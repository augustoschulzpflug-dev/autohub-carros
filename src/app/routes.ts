import { createBrowserRouter } from "react-router";
import { AppLayout } from "./components/layout/AppLayout";
import { BrandCatalog } from "./pages/BrandCatalog";
import { BrandDetail } from "./pages/BrandDetail";
import { CarDetail } from "./pages/CarDetail";
import { AdminPricing } from "./pages/AdminPricing";
import { NotFound } from "./pages/NotFound";
import { Diagnostics } from "./components/Diagnostics";
import { Recalls } from "./components/Recalls";
import { Maintenance } from "./components/Maintenance";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      { index: true, Component: BrandCatalog },
      { path: "carros/:brandId", Component: BrandDetail },
      { path: "carros/:brandId/:carId", Component: CarDetail },
      { path: "admin", Component: AdminPricing },
      { path: "diagnostic", Component: Diagnostics },
      { path: "recalls", Component: Recalls },
      { path: "maintenance", Component: Maintenance },
      { path: "*", Component: NotFound },
    ],
  },
]);
