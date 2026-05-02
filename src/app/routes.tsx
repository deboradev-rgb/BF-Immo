import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import HostLayout from "./components/HostLayout ";
import Home from "./pages/Home";
import Search from "./pages/Search";
import PropertyDetail from "./pages/PropertyDetail";
import Booking from "./pages/Booking";
import Profile from "./pages/Profile";
import PublishListing from "./pages/PublishListing";
import Messages from "./pages/Messages";
import HostDashboard from "./pages/HostDashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Trips from "./pages/Trips";
import Saved from "./pages/Saved";
import BecomeHost from "./pages/BecomeHost";
import Popular from "./pages/Popular";
import Hotels from "./pages/Hotels";
import City from "./pages/City";
import Service from "./pages/Service";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";
import Experience from "./pages/Experience";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
  
    children: [
      { index: true, element: <Home /> },
      { path: "search", element: <Search /> },
      { path: "experience", element: <Experience /> },
      { path: "popular", element: <Popular /> },
      { path: "hotels", element: <Hotels /> },
      { path: "city/:cityKey", element: <City /> },
      { path: "property/:id", element: <PropertyDetail /> },
      { path: "booking/:id", element: <Booking /> },
      { path: "profile", element: <Profile /> },
      { path: "saved", element: <Saved /> },
      { path: "messages", element: <Messages /> },
      { path: "publish", element: <PublishListing /> },
      { path: "host", element: <HostDashboard /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "trips", element: <Trips /> },
      { path: "become-host", element: <BecomeHost /> },
      { path: "service", element: <Service /> },
      { path: "legal", element: <Legal /> },
      { path: "*", element: <NotFound /> },
    ],
},

{

     path: "/host-dashboard",
    element: <HostLayout />,
    children: [
      { index: true, element: <HostDashboard /> },
      { path: "today", element: <HostDashboard /> },
      { path: "calendar", element: <HostDashboard /> },
      { path: "listings", element: <HostDashboard /> },
      { path: "messages", element: <HostDashboard /> },
    ],

    // element: <HostLayout />,
  },
]);
