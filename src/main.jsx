import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import "swiper/css";

// bootstrap css
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";

// fonts and icons
import "././assets/css/icofont.min.css";
import "././assets/css/animate.css";
import "././assets/css/style.min.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Home/Home.jsx";

import Shop from "./shop/Shop.jsx";
import Blogs from "./blogs/Blogs.jsx";
import SingleProduct from "./shop/SingleProduct.jsx";
import CardPage from "./shop/CardPage.jsx";
import SingleBlog from "./blogs/SingleBlog.jsx";
import About from "./about/About.jsx";
import Contact from "./contact/Contact.jsx";
import AuthProvider from "./context/AuthProvider.jsx";
import PrivateRouite from "./PrivateRoute/PrivateRouite.jsx";
import LogIn from "./components/LogIn.jsx";
import SignUp from "./components/SignUp.jsx";
import PrivateRoute from "./PrivateRoute/PrivateRouite.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },

      {
        path: "/shop",
        element:< Shop></Shop>,
      },
      {
        path: "shop/:id",
        element: <SingleProduct/>,
      },
      {
        path: "/blog",
        element: <Blogs />,
      },
      {
        path: "/contact",
        element: <Contact/>,
      },
     
      {
        path: "/blog/:id",
        element: <SingleBlog/>,
      },
      {
        path: "/About",
        element: <About/>,
      },
     
      {
        path: "/cart-page",
        element :<PrivateRouite><CardPage></CardPage></PrivateRouite>
         
      },
      {
        path : "/sign-up",
        element : <SignUp></SignUp>

      },
    ],
  },
  {
    path : "login",
    element : <LogIn/>
  },
  {
    path : "login/sign-up",
    element :<SignUp/>
  }
  
  
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <RouterProvider router={router} />
  </AuthProvider>
);
