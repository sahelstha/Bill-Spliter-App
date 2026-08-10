import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRootRoute, HeadContent, Outlet } from "@tanstack/react-router";
// import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

export const queryClient = new QueryClient();

const RootLayout = () => (
  <QueryClientProvider client={queryClient}>
    <HeadContent />
    <Outlet />
    {/* <TanStackRouterDevtools /> */}
  </QueryClientProvider>
);

export const Route = createRootRoute({ component: RootLayout });
