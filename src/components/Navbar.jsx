import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-4 bg-black text-sm md:text-lg">
        <Link to="/" className="py-1 font-bold text-white text-lg md:px-3 md:text-2xl">
            Game Recommended
        </Link>

        <Link to="/games" className="text-white">Games</Link>
    </nav>
  );
}