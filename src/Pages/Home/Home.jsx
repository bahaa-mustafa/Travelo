import { Helmet } from "react-helmet";
import FeaturedTours from "./FeaturedToursSection/FeaturedTours";
import Hero from "./HeroSection/Hero";
import Payment from "./PaymentSection/Payment";
import Review from "./ReviewSection/Review";
import FlightOver from "./FlightOverSection/FlightOver";
import FeatureHotel from "./FeatureHotelSection/FeatureHotel";
import HowItWork from "./HowItWorkSection/HowItWork";
import AiChatBot from "./aiChatBot/AiChatBot";

const Home = () => {
  console.log("Home page rendered");

  return (
    <>
      <Helmet>
        <title>Travelo-Home Page</title>
      </Helmet>
      <section className="min-h-screen">
        <Hero />
        <FeaturedTours />
        <Payment />
        <FlightOver />
        <FeatureHotel />
        <HowItWork />
        <Review />
      </section>
      <div className="fixed bottom-8 right-10 z-50">
        <AiChatBot />
      </div>
    </>
  );
};

export default Home;
