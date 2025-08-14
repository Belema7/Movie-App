import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-800 p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-white text-xl font-bold">🎬 Movie App</h1>
        <div className="space-x-4">
          <Link
            to="/"
            className="text-white hover:text-green-400 transition-colors"
          >
            Home
          </Link>
          <Link
            to="/favorites"
            className="text-white hover:text-green-400 transition-colors"
          >
            Favorites
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
