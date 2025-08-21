import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-brandDark text-brandGold px-8 py-4 shadow-md flex justify-between items-center">
      {/* Left: Title */}
      <div className="text-2xl font-extrabold tracking-wide">
        Eggbred Review Dashboard
      </div>

      {/* Right: Links */}
      <div className="space-x-10 text-lg font-medium">
        <Link to="/reviews" className="hover:text-white transition">
          Reviews
        </Link>
        <Link to="/locations" className="hover:text-white transition">
          Locations
        </Link>
        <Link to="/yelp" className="hover:text-white transition">
          Yelp Search
        </Link>
         <Link to="/social" className="hover:text-white transition">
         Social Posts
         </Link>
      </div>
    </nav>
    
  );
}

export default Navbar;
