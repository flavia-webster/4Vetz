import { createBrowserRouter } from "react-router";
import { Onboarding } from "./screens/Onboarding";
import { Login } from "./screens/Login";
import { Dashboard } from "./screens/Dashboard";
import { Consultation } from "./screens/Consultation";

export const router = createBrowserRouter([
  { path: "/", Component: Onboarding },
  { path: "/login", Component: Login },
  { path: "/dashboard", Component: Dashboard },
  { path: "/consultation/:id", Component: Consultation },
]);
