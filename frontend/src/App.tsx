import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import Layout from "./app/layout";
import { LoginForm } from "./components/login-form";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Register from "./pages/auth/register/Register";

type AppProps = {
  className?: string;
};
const App = ({ className }: AppProps) => {
  const queryClient = new QueryClient();

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
    },
    {
      path: "/auth/login",
      element: <LoginForm />,
    },
    {
      path: "/auth/register",
      element: <Register />,
    },
  ]);
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />;
    </QueryClientProvider>
  );
};

export default App;
