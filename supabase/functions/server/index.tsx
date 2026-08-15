import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

app.use("*", logger(console.log));
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// ─── helpers ──────────────────────────────────────────────────────────────────

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function getSession(token: string): Promise<boolean> {
  const sessions: Record<string, number> = (await kv.get("admin_sessions")) ?? {};
  const exp = sessions[token];
  if (!exp) return false;
  if (Date.now() > exp) {
    delete sessions[token];
    await kv.set("admin_sessions", sessions);
    return false;
  }
  return true;
}

async function requireAuth(c: any): Promise<boolean> {
  const token = c.req.header("Authorization")?.replace("Bearer ", "");
  if (!token) return false;
  return getSession(token);
}

// ─── health ───────────────────────────────────────────────────────────────────

app.get("/make-server-fc8c0a79/health", (c) => c.json({ status: "ok" }));

// ─── auth/setup — sets admin password (only allowed once) ────────────────────

app.post("/make-server-fc8c0a79/auth/setup", async (c) => {
  const existing = await kv.get("admin_password_hash");
  if (existing) return c.json({ error: "Admin already configured" }, 403);

  const { password } = await c.req.json();
  if (!password || password.length < 6)
    return c.json({ error: "Password too short" }, 400);

  const hash = await sha256(password);
  await kv.set("admin_password_hash", { hash });
  return c.json({ ok: true });
});

// ─── auth/login ───────────────────────────────────────────────────────────────

app.post("/make-server-fc8c0a79/auth/login", async (c) => {
  const { password } = await c.req.json();
  if (!password) return c.json({ error: "Missing password" }, 400);

  const stored = await kv.get("admin_password_hash");
  if (!stored) return c.json({ error: "Admin not configured" }, 404);

  const hash = await sha256(password);
  if (hash !== stored.hash) return c.json({ error: "Invalid password" }, 401);

  const token = crypto.randomUUID();
  const sessions: Record<string, number> = (await kv.get("admin_sessions")) ?? {};
  sessions[token] = Date.now() + 7 * 24 * 60 * 60 * 1000; // 7 days
  await kv.set("admin_sessions", sessions);

  return c.json({ token });
});

// ─── auth/verify ──────────────────────────────────────────────────────────────

app.get("/make-server-fc8c0a79/auth/verify", async (c) => {
  const ok = await requireAuth(c);
  return c.json({ authenticated: ok });
});

// ─── auth/logout ──────────────────────────────────────────────────────────────

app.post("/make-server-fc8c0a79/auth/logout", async (c) => {
  const token = c.req.header("Authorization")?.replace("Bearer ", "");
  if (token) {
    const sessions: Record<string, number> = (await kv.get("admin_sessions")) ?? {};
    delete sessions[token];
    await kv.set("admin_sessions", sessions);
  }
  return c.json({ ok: true });
});

// ─── auth/check-setup ─────────────────────────────────────────────────────────

app.get("/make-server-fc8c0a79/auth/check-setup", async (c) => {
  const existing = await kv.get("admin_password_hash");
  return c.json({ configured: !!existing });
});

// ─── car overrides — GET all ──────────────────────────────────────────────────

app.get("/make-server-fc8c0a79/cars/overrides", async (c) => {
  const overrides = await kv.getByPrefix("car_override_");
  // getByPrefix returns values only; we need keys too — use raw approach
  return c.json({ overrides });
});

// Special endpoint that returns key→value map
app.get("/make-server-fc8c0a79/cars/overrides-map", async (c) => {
  // Fetch all car overrides as a map { carId: overrideData }
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const { createClient } = await import("jsr:@supabase/supabase-js@2.49.8");
  const db = createClient(supabaseUrl, supabaseKey);

  const { data, error } = await db
    .from("kv_store_fc8c0a79")
    .select("key, value")
    .like("key", "car_override_%");

  if (error) return c.json({ error: error.message }, 500);

  const map: Record<string, any> = {};
  for (const row of data ?? []) {
    const carId = row.key.replace("car_override_", "");
    map[carId] = row.value;
  }
  return c.json({ overrides: map });
});

// ─── car overrides — PUT (upsert) ─────────────────────────────────────────────

app.put("/make-server-fc8c0a79/cars/overrides/:carId", async (c) => {
  const ok = await requireAuth(c);
  if (!ok) return c.json({ error: "Unauthorized" }, 401);

  const carId = c.req.param("carId");
  const body = await c.req.json();

  // Merge with existing override if any
  const existing = (await kv.get(`car_override_${carId}`)) ?? {};
  const merged = { ...existing, ...body, updatedAt: new Date().toISOString() };
  await kv.set(`car_override_${carId}`, merged);

  return c.json({ ok: true, carId, data: merged });
});

// ─── car overrides — DELETE (revert to base data) ────────────────────────────

app.delete("/make-server-fc8c0a79/cars/overrides/:carId", async (c) => {
  const ok = await requireAuth(c);
  if (!ok) return c.json({ error: "Unauthorized" }, 401);

  const carId = c.req.param("carId");
  await kv.del(`car_override_${carId}`);
  return c.json({ ok: true, carId });
});

Deno.serve(app.fetch);
