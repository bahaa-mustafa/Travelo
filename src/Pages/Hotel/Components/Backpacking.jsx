export default function Backpacking (){
    return <>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div className="bg-teal-500 text-white rounded-2xl p-10 flex flex-col justify-between min-h-105">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-3xl font-bold leading-snug">
                    Backpacking
                    <br />
                    Sri Lanka
                  </h3>

                  <div className="bg-white text-black px-4 py-2 rounded-lg text-sm font-semibold text-right">
                    From <br />
                    $700
                  </div>
                </div>

                <p className="text-sm text-teal-50 leading-relaxed">
                  Traveling is a unique experience as it's the best way to
                  unplug from the pushes and pulls of daily life. It helps us to
                  forget about our problems, frustrations, and fears at home.
                  During our journey, we experience life in different ways. We
                  explore new places, cultures, cuisines, traditions, and ways
                  of living.
                </p>
              </div>

              <button className="bg-white text-black py-3 rounded-lg font-semibold mt-8">
                Book Flight
              </button>
            </div>

            {/* الصور */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden aspect-4/3">
                <img
                  src="/assets/images/srilanka1.jpg"
                  alt="Sri Lanka nature"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="rounded-xl overflow-hidden aspect-4/3">
                <img
                  src="/assets/images/srilanka2.jpg"
                  alt="Sri Lanka beach"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="rounded-xl overflow-hidden aspect-4/3">
                <img
                  src="/assets/images/srilanka3.jpg"
                  alt="Sri Lanka forest"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="rounded-xl overflow-hidden aspect-4/3">
                <img
                  src="/assets/images/srilanka4.jpg"
                  alt="Sri Lanka resort"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
    </>
}