import { createBrowserRouter, Navigate } from "react-router";
import Layout from "./components/Layout";
import HostLayout from "./components/HostLayout ";
import Home from "./pages/Home";
import MobileHome from "./pages/MobileHome";
import Search from "./pages/Search";
import PropertyDetail from "./pages/PropertyDetail";
import Booking from "./pages/Booking";
import Profile from "./pages/Profile";
import PublishListing from "./pages/PublishListing";
import Messages from "./pages/Messages";
import HostDashboard from "./pages/HostDashboard";
import Help from "./pages/Help";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Trips from "./pages/Trips";
import Saved from "./pages/Saved";
import Favorites from "./pages/Favorites";
import BecomeHost from "./pages/BecomeHost";
import Popular from "./pages/Popular";
import Hotels from "./pages/Hotels";
import City from "./pages/City";
import Service from "./pages/Service";
import Legal from "./pages/Legal";
import About from "./pages/About";
import Blog from "./pages/Blog";
import ReservationConfirmation from "./pages/ReservationConfirmation";
import NotFound from "./pages/NotFound";
import Experience from "./pages/Experience";

export const router = createBrowserRouter([
  {
    path: "/mobile",
    element: <MobileHome />,
  },
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "search", element: <Search /> },
      { path: "s/logements", element: <Search /> },
      { path: "experience", element: <Experience /> },
      { path: "popular", element: <Popular /> },
      { path: "hotels", element: <Hotels /> },
      { path: "s/hotels", element: <Hotels /> },
      { path: "city/:cityKey", element: <City /> },
      { path: "property/:id", element: <PropertyDetail /> },
      { path: "annonce/:id", element: <PropertyDetail /> },
      { path: "booking/:id", element: <Booking /> },
      { path: "reserver/:id", element: <Booking /> },
      { path: "reserver/confirmation/:id", element: <ReservationConfirmation /> },
      { path: "profile", element: <Profile /> },
      { path: "profil/:id", element: <Profile /> },
      { path: "mon-compte", element: <Profile /> },
      { path: "mon-compte/reservations", element: <Trips /> },
      { path: "saved", element: <Saved /> },
      { path: "favoris", element: <Favorites /> },
      { path: "messages", element: <Messages /> },
      { path: "become-host", element: <BecomeHost /> },
      { path: "publier-annonce", element: <PublishListing /> },
      { path: "service", element: <Service /> },
      { path: "legal", element: <Legal /> },
      { path: "mentions-legales", element: <Legal /> },
      { path: "help", element: <Help /> },
      { path: "aide", element: <Help /> },
      { path: "about", element: <About /> },
      { path: "a-propos", element: <About /> },
      { path: "blog", element: <Blog /> },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    path: "/hote",
    element: <HostLayout />,
    children: [
      { index: true, element: <Navigate to="tableau-de-bord" replace /> },
      { path: "tableau-de-bord", element: <HostDashboard /> },
      { path: "annonces", element: <HostDashboard /> },
      { path: "calendrier", element: <HostDashboard /> },
      { path: "reservations", element: <HostDashboard /> },
      { path: "messages", element: <HostDashboard /> },
    ],
  },
  {
    path: "/host-dashboard",
    element: <Navigate to="/hote" replace />,
  },
]);
