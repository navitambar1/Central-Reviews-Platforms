import { BrowserRouter as Router, Routes, Route, Link, Outlet } from "react-router-dom";
import Reviews from "./pages/Reviews";
import Locations from "./pages/Locations";
import YelpSearch from "./pages/YelpSearch";
import SocialPosts from "./pages/SocialPosts";
import Navbar from "./components/Navbar";

// ---- Layouts for grouping ----
function ReviewsLayout() {
  return (
    <div>
      {/* Sub Navigation for Reviews module */}
      <div className="bg-brandDark text-brandGold px-6 py-3 flex gap-8 text-lg font-medium border-b border-brandGold">
        <Link to="dashboard" className="hover:text-white">Reviews Dashboard</Link>
        <Link to="locations" className="hover:text-white">Locations</Link>
        <Link to="yelp" className="hover:text-white">Yelp Search</Link>
      </div>
      <div className="p-6">
        <Outlet /> {/* Nested pages render here */}
      </div>
    </div>
  );
}

function SocialLayout() {
  return (
    <div>
      {/* Sub Navigation for Social module */}
      <div className="bg-brandDark text-brandGold px-6 py-3 flex gap-8 text-lg font-medium border-b border-brandGold">
        <Link to="posts" className="hover:text-white">Social Posts</Link>
        {/* later: add Social Analytics, Scheduler, etc */}
      </div>
      <div className="p-6">
        <Outlet />
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      {/* Main Navbar */}
      <nav className="bg-brandDark text-brandGold px-8 py-4 shadow-md flex justify-between items-center">
        <div className="text-2xl font-extrabold tracking-wide">Review Dashboard</div>
        <div className="space-x-10 text-lg font-medium">
          <Link to="/reviews" className="hover:text-white transition">Reviews</Link>
          <Link to="/social" className="hover:text-white transition">Social Media</Link>
        </div>
      </nav>

      <div className="min-h-screen bg-brandDark text-white">
        <Routes>
          <Route path="/reviews" element={<ReviewsLayout />}>
            <Route path="dashboard" element={<Reviews />} />
            <Route path="locations" element={<Locations />} />
            <Route path="yelp" element={<YelpSearch />} />
          </Route>

          <Route path="/social" element={<SocialLayout />}>
            <Route path="posts" element={<SocialPosts />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
