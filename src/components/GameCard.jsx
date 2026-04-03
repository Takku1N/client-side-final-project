
import { Link } from "react-router-dom";

export default function GameCard({ game }) {
  return (
    <div className="relative rounded-xl overflow-hidden group">
      <img
        src={game.image}
        alt={game.title}
        className="w-full h-[260px] object-cover group-hover:scale-105 transition duration-500"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>

      <div className="absolute bottom-6 left-6 text-white">
        <h3 className="text-xl font-bold">
          {game.title}
        </h3>
      </div>

      <div className="absolute bottom-6 right-6 flex gap-3 opacity-0 group-hover:opacity-100 transition duration-300">
        <Link
          to={`/games/${game.id}`}
          className="bg-white text-black px-4 py-2 rounded-full text-sm hover:scale-105 transition"
        >
          Details
        </Link>

        <button className="relative w-16 bg-green-500 text-white py-2 rounded-full text-sm overflow-hidden group/buy flex items-center justify-center">
          <span className="absolute transition-opacity duration-300 opacity-100 group-hover/buy:opacity-0">
            Buy
          </span>

          <span className="absolute transition-opacity duration-300 opacity-0 group-hover/buy:opacity-100">
            {game.price === 0 ? "Free" : `฿${new Intl.NumberFormat("th-TH").format(game.price)}`}
          </span>
        </button>
      </div>
    </div>
  );
}