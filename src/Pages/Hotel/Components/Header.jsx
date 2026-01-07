export default function HotelHeader() {
    return <>
          {/* HERO */}
      <div
        className="relative h-130"
        style={{
          background: `linear-gradient(90deg, rgba(0,35,77,.65) 15%, rgba(0,35,77,0) 75%), url(/assets/images/hoteldetail1.jpg) center/cover no-repeat`,
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-10 pt-36">
          <h1 className="text-white text-5xl font-bold max-w-lg leading-tight">
            Make your travel wishlist, we’ll do the rest
          </h1>
          <p className="text-white text-lg mt-4">
            Special offers to suit your plan
          </p>
        </div>
      </div>
    </>
}