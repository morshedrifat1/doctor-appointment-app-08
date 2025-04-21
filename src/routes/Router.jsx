import { createBrowserRouter } from "react-router";
import MainLayouts from "../layouts/MainLayouts";
import Home from "../pages/Home";
import MyBooking from "../pages/MyBooking";
import Blog from "../pages/Blog";
import ContactUs from "../pages/ContactUs";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayouts,
    children: [
      {
        index: true,
        Component:Home,
      },
      {
        path:'/my-booking',
        Component:MyBooking
      },
      {
        path:'/blog',
        Component:Blog
      },
      {
        path:'/contact-us',
        Component:ContactUs
      }
    ],
  },
]);
