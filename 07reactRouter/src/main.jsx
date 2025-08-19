import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Layout from "./Layout.jsx";
import Home from "./components/Home/home.jsx";
import About from "./components/AboutUs/about.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Github, { githubinfoLoader } from "./components/Github/Github.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,  // ✅ default route
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "github",
        element: <Github />,
        loader: githubinfoLoader, 
        errorElement: <p>Failed to load GitHub data.</p> // ✅ loader works here
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} /> {/* ✅ data router */}
  </StrictMode>
);
