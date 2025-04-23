import { createBrowserRouter } from "react-router";
import MainLayouts from "../layouts/MainLayouts";
import Home from "../pages/Home";
import MyBooking from "../pages/MyBooking";
import Blog from "../pages/Blog";
import ContactUs from "../pages/ContactUs";
import DoctorDetails from "../pages/DoctorDetails";
import ErrorPage from "../pages/ErrorPage";
import DoctorDetailsError from "../components/DoctorDetailsError";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayouts,
    errorElement:<ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        Component:Home,
        hydrateFallbackElement:<div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-bars loading-xl"></span>
      </div>,
        loader:()=>fetch('../doctors.json')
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
      },
      {
        path:'/doctor-details/:id',
        Component:DoctorDetails,
        errorElement:<DoctorDetailsError></DoctorDetailsError>,
        hydrateFallbackElement:<div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-bars loading-xl"></span>
      </div>,
        loader:()=>fetch('../doctors.json')
      }
    ],
  },
]);
