import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "../pages/Home";
import NewExpense from "../pages/NewExpense";
import EditExpense from "../pages/EditExpense";
import NotFound from "../pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "new", element: <NewExpense /> },
      { path: "edit/:id", element: <EditExpense /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
