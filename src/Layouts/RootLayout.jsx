import { Outlet } from "react-router-dom";
import Navbar from "./Navbar/Navbar";
import Footer from "./Footer/Footer";
import { Suspense } from "react";

const RootLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        <Suspense
          fallback={
            <div
              className="animate-spin 
                          rounded-full 
                          h-12 w-12 
                          border-4 
                          border-t-transparent 
                       border-blue-500 m-auto mt-20"
            ></div>
          }
        >
          <Outlet />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
};

export default RootLayout;
