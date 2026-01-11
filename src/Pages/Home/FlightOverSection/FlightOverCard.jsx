import { FaRegHeart, FaRegClock } from "react-icons/fa";
import ArrowIcons from "/assets/images/ArrowIcon.svg.png";
import { Link } from "react-router-dom";

const FlightOverCard = ({ src }) => {
  return (
    <div className="relative w-full lg:w-1/2 mb-6 group">
      {/* card image */}
      <img
        src={src}
        alt="Flight Offer"
        className="w-full md:w-[50%] h-auto max-h-62.5 rounded-3xl shadow-md object-cover"
      />
      <div className="absolute top-6 left-6 bg-white p-2 rounded-full shadow-md cursor-pointer hover:bg-gray-100 transition duration-300 z-10">
        <FaRegHeart />
      </div>

      {/* card details */}
      <div className="bg-white rounded-3xl absolute top-[0%] h-full right-2 md:right-auto md:left-[40%] w-[65%] md:w-[55%] px-4 md:p-5 shadow-lg z-10">
        <div className="main-font">
          {/* div1 */}
          <div className="flex items-center gap-2 md:gap-5 justify-between mb-2 pt-6 md:pt-2">
            <div className="flex items-center gap-1 ">
              <FaRegClock />
              <h3 className="text-sm md:text-[20px] text-nowrap lg:text-[10px]">09 Jun 2024</h3>
            </div>

            <div className="flex items-center gap-1">
              <FaRegClock />
              <h3 className="text-sm md:text-[20px] text-nowrap lg:text-[10px]">16 Jun 2024</h3>
            </div>
          </div>

          {/* div2 */}
          <div className="flex items-center gap-1 justify-between">
            <h3 className=" md:text-[20px] font-extrabold lg:font-bold lg:text-sm">Denmark</h3>
            <img
              src={ArrowIcons}
              alt="Arrow Icon"
              className="w-8 h-8 font-bold"
            />
            <h3 className="md:text-[20px] font-extrabold lg:font-bold lg:text-sm">New York</h3>
          </div>

          {/* div3 */}

          <div className="flex items-center gap-7 md:gap-10 justify-between">
            <div className="my-5  space-y-2">
              <h3 className="font-medium text-[#575756] lg:text-sm">Business</h3>
              <h3 className="font-extrabold text[20px] lg:text-sm ">$288.15</h3>
            </div>

            <div className="space-y-2">
              <h3 className="font-medium text-[#575756] lg:text-sm">Business</h3>
              <h3 className="font-extrabold text[20px] lg:text-sm">$288.15</h3>
            </div>
            <div></div>
          </div>

          {/* div4 */}
          <div className="flex items-center justify-between gap-5 pb-10">
            <h3 className="text-[#737373] font-medium text-nowrap lg:text-sm">18 Seats left</h3>
            <Link
              to={`/payment/2548`}
              className="bg-teal-500 px-1 py-1 md:px-5 md:py-2 font-bold text-sm rounded-md hover:bg-teal-600 transition duration-300 cursor-pointer text-nowrap lg:text-sm text-white"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightOverCard;
