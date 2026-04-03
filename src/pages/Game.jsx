import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import GameGrid from "../components/GameGrid";

export default function GamePage() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    fetch("/games.json")
      .then(res => res.json())
      .then(data => setGames(data))
      .catch(err => console.error("โหลด JSON ไม่ได้:", err));
  }, []);

  return (
    <div className="px-16 py-6">
      <h1 className="text-4xl font-bold">Games</h1>

      <div className="mt-6">
        <GameGrid games={games}/>
      </div>
    </div>
  );
}