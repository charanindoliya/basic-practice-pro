import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import "./index.css";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ChangePassword from "./pages/ChangePassword";
import Acknowledgement from "./pages/Acknowledgement";
import Form from "./components/Form";
import { useSelector } from "react-redux";


export default function App() {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  const routes = createBrowserRouter([
    {
      path: "/",
      element: !isLoggedIn ? <LoginPage /> : <Navigate to='/dashboard' />,
    },
    {
      path: "/dashboard",
      element: isLoggedIn ? <Dashboard /> : <Navigate to='/' />,
      children: [
        {
          index: true,
          element: <Form />,
        },
        {
          path: "change-password",
          element: <ChangePassword />,
        },
        {
          path: "ack",
          element: <Acknowledgement />,
        }
      ],
    },
    {
      path: "/forgot-password",
      element: <ForgotPasswordPage />,
    },
  ]);

  return (
    <>
      <RouterProvider router={routes} />
    </>
  );
}
