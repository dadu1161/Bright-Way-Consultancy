import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FALLBACK_DESTINATIONS } from "../utils";

function Packages() {
  const fromStore = useSelector((state) => state.destination.destinations);
  const packages = fromStore?.length > 0 ? fromStore : FALLBACK_DESTINATIONS;

  return (
    <div className="min-w-screen flex flex-col items-center bg-gradient-to-br from-[#1a2744] via-[#2C3F63] to-[#1e3a5f]">
      <div className="w-full pb-12">
        <div className="text-center py-12 px-6">
          <span className="inline-block bg-white/10 text-white/80 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Study Options
          </span>
          <h2 className="text-3xl sm:text-4xl text-white font-extrabold tracking-tight">
            Study Abroad Packages
          </h2>
          <p className="mt-2 text-white/60 text-sm">Explore your perfect destination</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:gap-8 px-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-8 xl:px-12 pb-8">
          {packages.map((destination) => (
            <article
              key={destination.id}
              className="bg-white flex flex-col rounded-2xl overflow-hidden shadow-xl group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-full overflow-hidden aspect-[4/3]">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src={destination.photo}
                  alt={destination.title}
                  loading="lazy"
                />
              </div>
              <div className="flex flex-col flex-1 p-5">
                <h3 className="text-lg font-bold text-[#2C3F63] mb-2">{destination.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1 line-clamp-3">
                  {destination.short_desc}
                </p>
                <Link
                  to={`/destination/${destination.id}`}
                  className="inline-flex justify-center px-6 py-2.5 rounded-xl border-2 border-[#F48E20] text-[#F48E20] font-bold text-sm hover:bg-[#F48E20] hover:text-white transition-all"
                >
                  Explore →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Packages;
