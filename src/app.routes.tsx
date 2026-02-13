import { createBrowserRouter, Navigate } from "react-router";
import { AuthLayout } from "./auth/layouts/AuthLayout";
import { LoginPage } from "./auth/pages/LoginPage";
import { lazy } from "react";
import { DashboardPage } from "./admin/pages/DashboardPage";
import { PokemonPage } from "./admin/pages/PokemonPage";

const AdminLayout = lazy(() => import("./admin/layouts/AdminLayout"));

export const appRoute = createBrowserRouter([
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/auth/login" />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/admin/dashboard" />,
      },
      {
        path: "dashboard",
        element: <DashboardPage />,
      },
      {
        path: "pokemon",
        element: <PokemonPage />,
      },
    ],
  },
]);
