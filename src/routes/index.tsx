import React from "react";
import { useRoutes } from "react-router-dom";

const HomePage = React.lazy(() => import("../pages/HomePage"));
const ContactPage = React.lazy(() => import("../pages/ContactPage"));
const PageNotFound = React.lazy(() => import("../pages/PageNotFound"));

const Routing = () => {
  const routes = useRoutes([
    { path: "/", element: <HomePage /> },
    { path: "/dental-landing-page", element: <HomePage /> },

 

   

  

    { path: "/contact", element: <ContactPage /> },
    { path: "/dental-landing-page/contact", element: <ContactPage /> },

    { path: "/*", element: <PageNotFound /> },
  ]);

  return routes;
};

export default Routing;
