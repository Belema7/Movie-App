import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-800 p-4 shadow-md position-st top-0 z-50 ">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-white text-xl font-bold">🎬 Movie App</h1>
        <div className="space-x-4">
          <Link
            to="/"
            className="text-white hover:text-green-400 transition-colors text-[28px] font-medium "
          >
            Home
          </Link>
          <Link
            to="/favorites"
            className="text-white hover:text-green-400 transition-colors text-[28px] font-medium"
          >
            Favorites
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
