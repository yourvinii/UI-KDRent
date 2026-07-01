import { createBrowserRouter } from "react-router-dom";
import PropertyDetailsPage from "./pages/PropertyDetailsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <PropertyDetailsPage />,
  },
]);

export default router;
