import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  // The index route for the root path ("/")
  index("routes/home.tsx"),

  // Route for "/auth"
  route('/auth', 'routes/auth.tsx'),

  // Route for "/upload"
  route('/upload', 'routes/upload.tsx'),

  route('/resume/:id', 'routes/resume.tsx'),
  // Route for "/wipe"
  route('/wipe', 'routes/wipe.tsx'),
] satisfies RouteConfig;
