import { createBrowserRouter } from "react-router";
import ProtectedRoute from "./features/auth/ProtectedRoute.jsx";
import Account from "./features/interview/pages/Account.jsx";
import Home from "./features/interview/pages/Home.jsx";
import Landing from "./features/interview/pages/Landing.jsx";
import ReportDetail from "./features/interview/pages/ReportDetail.jsx";
import Login from "./features/auth/pages/Login.jsx";
import Register from "./features/auth/pages/Register.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Landing />
  },
  {
    path: "/app",
    element: <ProtectedRoute><Home /></ProtectedRoute>
  },
  {
    path: "/account",
    element: <ProtectedRoute><Account /></ProtectedRoute>
  },
  {
    path: "/reports/:reportId",
    element: <ProtectedRoute><ReportDetail /></ProtectedRoute>
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <Register />
  }
]);

export default router;