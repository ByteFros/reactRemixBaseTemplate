import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("pages/_index.tsx"),
  route("dashboard", "pages/dashboard.tsx"),
] satisfies RouteConfig;
