import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function GameDetail() {
  const { id } = useParams();
  const [game, setGame] = useState(null);

  useEffect(() => {
    fetch("/games.json")
      .then(res => res.json())
      .then(data => {
        const found = data.find(g => g.id === Number(id));
        setGame(found);
      });
  }, [id]);

  if (!game) {
    return <div className="text-center py-20">Game not found</div>;
  }

  return (
    <div className="bg-black text-white -mt-2">

      {/* HERO */}
      <section
        className="relative h-[80vh] md:h-[90vh] flex items-end bg-cover bg-center"
        style={{ backgroundImage: `url(${game.image})` }}
      >
        <div className="bg-black/60 w-full p-12 flex justify-between items-end">

          {/* 🔵 ฝั่งซ้าย */}
          <div>
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              {game.title}
            </h1>

            <div className="flex gap-3 text-sm text-gray-300 mb-6 flex-wrap">
              {game.genre.map((g, i) => (
                <span key={i} className="bg-zinc-800 px-3 py-1 rounded">
                  {g}
                </span>
              ))}
            </div>

            <p className="text-gray-300 max-w-xl">
              {game.overview}
            </p>
          </div>

          <div>
            <button className="relative w-50 bg-green-500 hover:bg-green-600 text-white py-8 rounded-full text-4xl overflow-hidden group flex items-center justify-center transition-all duration-300 ease-in-out shadow-lg hover:scale-105">

              <span className="absolute transition-all duration-300 translate-y-0 group-hover:-translate-y-20">
                Buy
              </span>

              <span className="absolute transition-all duration-300 translate-y-full group-hover:-translate-y-6 pt-10">
                {game.price === 0
                  ? "Free"
                  : `฿${new Intl.NumberFormat("th-TH").format(game.price)}`
                }
              </span>

            </button>
          </div>

        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pt-24 grid md:grid-cols-2 gap-16">

        <div>
          <h2 className="text-4xl font-bold mb-6">
            About The Game
          </h2>
          <p className="text-gray-400 leading-relaxed">
            {game.description}
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold">Platforms</h3>
            <p className="text-gray-400">
              {game.platform.join(", ")}
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">Genre</h3>
            <p className="text-gray-400">
              {game.genre.join(", ")}
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">Developer</h3>
            <p className="text-gray-400">{game.developer}</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">Publisher</h3>
            <p className="text-gray-400">{game.publisher}</p>
          </div>
        </div>

      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24 pt-10">
        <h3 className="text-3xl font-bold mt-10 mb-6">
          System Requirements
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border border-zinc-700 text-sm">

            <thead className="bg-zinc-900">
              <tr>
                <th className="p-4 border border-zinc-700"></th>
                <th className="p-4 border border-zinc-700">Minimum</th>
                <th className="p-4 border border-zinc-700">Recommended</th>
              </tr>
            </thead>

            <tbody className="text-gray-300">

              <tr>
                <td className="p-4 border border-zinc-700 font-semibold">OS</td>
                <td className="p-4 border border-zinc-700">{game.system_requirements.minimum.os}</td>
                <td className="p-4 border border-zinc-700">{game.system_requirements.recommended.os}</td>
              </tr>

              <tr>
                <td className="p-4 border border-zinc-700 font-semibold">Processor</td>
                <td className="p-4 border border-zinc-700">{game.system_requirements.minimum.processor}</td>
                <td className="p-4 border border-zinc-700">{game.system_requirements.recommended.processor}</td>
              </tr>

              <tr>
                <td className="p-4 border border-zinc-700 font-semibold">Memory</td>
                <td className="p-4 border border-zinc-700">{game.system_requirements.minimum.memory}</td>
                <td className="p-4 border border-zinc-700">{game.system_requirements.recommended.memory}</td>
              </tr>

              <tr>
                <td className="p-4 border border-zinc-700 font-semibold">Graphics</td>
                <td className="p-4 border border-zinc-700">{game.system_requirements.minimum.graphics}</td>
                <td className="p-4 border border-zinc-700">{game.system_requirements.recommended.graphics}</td>
              </tr>

              <tr>
                <td className="p-4 border border-zinc-700 font-semibold">Storage</td>
                <td className="p-4 border border-zinc-700">{game.system_requirements.minimum.storage}</td>
                <td className="p-4 border border-zinc-700">{game.system_requirements.recommended.storage}</td>
              </tr>

            </tbody>

          </table>
        </div>
      </section>

    </div>
  );
}