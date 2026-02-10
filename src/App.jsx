import { createHashRouter, RouterProvider } from "react-router-dom";
import { lazy, Suspense } from "react";

// layouts
import RootLayout from "./Layouts/RootLayout.jsx";
import ProfileLayout from "./Layouts/ProfileLayout.jsx";

// normal imports
import BookingDetails from "./Pages/Home/FlightFlow/BookingDetails.jsx";
import Restaurant from "./Pages/restaurant/Resturant.jsx";
import Menu from "./Pages/restaurant/menu/Menu.jsx";
import Shop from "./Pages/restaurant/shop/Shop.jsx";
import ShopDetails from "./Pages/restaurant/details/ShopDetails.jsx";
import Cart from "./Pages/restaurant/cart/Cart.jsx";
import Blog from "./Pages/restaurant/blog/Blog.jsx";
import Contact from "./Pages/contact/Contact.jsx";
import FlightPayment from "./Pages/Home/FlightFlow/FlightPayment.jsx";
import MyNextTripDetails from "./components/profile/MyNextTripDetails.jsx";
import Cities from "./Pages/city/Cities.jsx";
import CityDetails from "./Pages/city/cityDetails/CityDetails.jsx";
import Support from "./Pages/profile/Support.jsx";
import Feedback from "./components/feedback/Feedback.jsx";

// lazy pages
const Home = lazy(() => import("./Pages/Home/Home.jsx"));
const SignUPTourist = lazy(() => import("./Pages/Auth/SignUPTourist.jsx"));
const Login = lazy(() => import("./Pages/Auth/Login.jsx"));
const ForgetPassword = lazy(() => import("./Pages/Auth/ForgetPassword.jsx"));
const ResetPassword = lazy(() => import("./Pages/Auth/ResetPassword.jsx"));
const Payment = lazy(() => import("./Pages/Payment/Payment.jsx"));
const ReservationSuccess = lazy(() =>
  import("./Pages/ReservationSuccess/ReservationSuccess.jsx")
);
const NotFound = lazy(() => import("./Pages/NotFound/NotFound.jsx"));

// profile
const PersonalData = lazy(() => import("./Pages/profile/PersonalData.jsx"));
const PaymentAccount = lazy(() => import("./Pages/profile/PaymentAccount.jsx"));
const WishLists = lazy(() => import("./Pages/profile/WishLists.jsx"));
const Reviews = lazy(() => import("./Pages/profile/Reviews.jsx"));
const Settings = lazy(() => import("./Pages/profile/Settings.jsx"));
const AllTrips = lazy(() => import("./Pages/profile/trips/AllTrips.jsx"));
const ActiveTrips = lazy(() => import("./Pages/profile/trips/ActiveTrips.jsx"));
const Details = lazy(() => import("./Pages/profile/trips/Details.jsx"));

// flight flow
const FlightFlow = lazy(() =>
  import("./Pages/Home/FlightFlow/FlightFlow.jsx")
);
const FlightLists = lazy(() =>
  import("./Pages/Home/FlightFlow/FlightLists.jsx")
);
const FlightDeals = lazy(() =>
  import("./Pages/Home/FlightFlow/FlightDeals.jsx")
);

// search
const SearchResults = lazy(() =>
  import("./components/Search/SearchResults.jsx")
);
const LoadingPage = lazy(() =>
  import("./components/Search/LoadingPage.jsx")
);
const Modal = lazy(() => import("./components/Search/Modal.jsx"));

// hotel
const HotelDetailPage1 = lazy(() =>
  import("./Pages/Hotel/HotelDetailPage1.jsx")
);
const PropertyDetails = lazy(() =>
  import("./components/HotelDetail/PropertyDetails.jsx")
);
const Mapp = lazy(() => import("./components/HotelDetail/map.jsx"));
import VerifyPasswordCode from './Pages/Auth/VerifyPasswordCode';
import { Toaster } from "react-hot-toast";
import AddCity from "./components/profile/AddCity.jsx";
import HotelsAllLists from "./components/profile/HotelsAllLists.jsx";
// import  timer  from '/assets/icons/timer.png';

// loader
const Loader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-4 border-t-transparent border-blue-500"></div>
  </div>
);

const App = () => {
  const router = createHashRouter([
    {
      path: "/",
      element: <RootLayout />,
      children: [
        { index: true, element: <Home /> },

        // flight
        { path: "tickets", element: <FlightFlow /> },
        { path: "booking-details", element: <BookingDetails /> },
        { path: "flight-lists", element: <FlightLists /> },
        { path: "flight-lists/:id", element: <FlightDeals /> },
        { path: "flight-lists/:id/payment", element: <FlightPayment /> },

        // search
        
        { path: "loading", element: <LoadingPage /> },
        { path: "modal", element: <Modal /> },

        // payment
        { path: "payment/:id", element: <Payment /> },
        {
          path: "reservationSuccess/:id",
          element: <ReservationSuccess />,
        },

        // cities & restaurants
        { path: "cities", element: <Cities /> },
        { path: "cities/:cityId", element: <CityDetails /> },
        { path: "cities/:cityId/restaurants", element: <SearchResults /> },
        { path: "cities/:cityId/restaurants/:id", element: <Restaurant /> },
        {
          path: "cities/:cityId/restaurant/menu",
          element: <Menu />,
        },
        {
          path: "cities/:cityId/restaurant/shop",
          element: <Shop />,
        },
        {
          path: "cities/:cityId/restaurant/shop/details",
          element: <ShopDetails />,
        },
        {
          path: "cities/:cityId/restaurant/blog",
          element: <Blog />,
        },
        { path: "cart", element: <Cart /> },

        // hotels
        { path: "cities/:cityId/hotels", element: <SearchResults /> },
        {
          path: "cities/:cityId/hotels/:id",
          element: <HotelDetailPage1 />,
        },
        { path: "property-details", element: <PropertyDetails /> },
        { path: "map", element: <Mapp /> },

        // contact
        { path: "contact", element: <Contact /> },

        { path: "*", element: <NotFound /> },
      ],
    },

    // auth
    // { path: "signup", element: <SignUp /> },
    { path: "signup", element: <SignUPTourist /> },
    // { path: "signuph", element: <SignUPHotel /> },
    { path: "login", element: <Login /> },
    { path: "forget-password", element: <ForgetPassword /> },
    { path: "reset-password", element: <ResetPassword /> },
    { path: "verify-password", element: <VerifyPasswordCode /> },

    // profile
    {
      path: "profile",
      element: <ProfileLayout />,
      children: [
        { path: "personal-data", element: <PersonalData /> },
        // { path: "payment-account", element: <PaymentAccount /> },
        { path: "AddRestaurant", element: <WishLists /> },
        { path: "AddCity", element: <AddCity /> },
        { path: "AddHotel", element: <HotelsAllLists /> },
        
        // { path: "reviews", element: <Reviews /> },
        // { path: "settings", element: <Settings /> },
        // { path: "feedback", element: <Feedback /> },
        { path: "wishlists/next-trip", element: <MyNextTripDetails /> },

        // {
        //   path: "trips",
        //   children: [
        //     { path: "all", element: <AllTrips /> },
        //     { path: "active", element: <ActiveTrips /> },
        //     { path: "details/:id", element: <Details /> },
        //   ],
        // },
        // { path: "support", element: <Support /> },
      ],
    },

    { path: "*", element: <NotFound /> },
  ]);

  return (
    <Suspense fallback={<Loader />}>
      <Toaster position="top-right" reverseOrder={false} timer={3000} />
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default App;
