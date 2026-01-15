import { motion } from "framer-motion";
import FullSearchWidget from "./FullSearchWidget";
import hero from "../../../assets/img/hero.jpg"

const Hero = () => {
  return (
    <section className="relative flex items-center justify-center min-h-[80vh] hero-bg pb-20 md:pb-0" style={{backgroundImage: `url(${hero})`}}>
      <div className="absolute inset-0 bg-black/20"></div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center text-white w-full px-4"
      >
       
        <div className="flex flex-col gap-4 justify-center mt-6">
           <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-10 mx-auto max-w-4xl main-font relative">
          Unleash Your Wanderlust Book Your Next Journey
        </h1>
        <p className="text-lg md:text-2xl mb-8 mx-auto max-w-3xl text-gray-300  main-font font-extralight relative">
          Crafting Exceptional Journeys: Your Global Escape Planner. Unleash
          Your Wanderlust: Seamless Travel, Extraordinary Adventures
        </p>
        </div>

    
      </motion.div>
         <FullSearchWidget/>
    </section>
  );
};

export default Hero;
