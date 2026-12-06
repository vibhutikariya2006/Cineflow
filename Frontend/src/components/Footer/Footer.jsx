import { Link } from "react-router-dom";
import {
  Film,
  ArrowUp,
  Heart,
} from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (

    
    <footer className="bg-[#080b14] border-t border-white/10 text-gray-400">
      
{/* { Educational Disclaimer }  */}

<div className="bg-[#111827] border-y border-white/10 px-6 py-5">   <div className="max-w-7xl mx-auto text-center">     <h3 className="text-white font-semibold text-sm mb-2">       Educational Purpose Disclaimer     </h3>

<p className="text-gray-400 text-xs sm:text-sm leading-6 max-w-5xl mx-auto">
  Cineflow is a personal educational project developed for learning
  and demonstration purposes only. All movie titles, posters, images,
  trailers, videos, and other related content belong to their respective
  copyright owners. Cineflow does not claim ownership of any third-party
  content. All trademarks and copyrights belong to their respective
  owners. If you are a copyright owner and have concerns regarding any
  content displayed on this platform, please email us at vibhuticoding@gmail.com for its review
  and removal.
</p>
</div>
</div>


      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-8">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-5">
              <div className="bg-red-600 p-2 rounded-lg">
                <Film size={23} className="text-white" />
              </div>
              <span className="text-2xl font-bold text-white">
                Cine<span className="text-red-500">flow</span>
              </span>
            </Link>

            <p className="text-sm leading-7 max-w-xs">
              Your ultimate destination for movies. Discover amazing films,
              explore different genres, and enjoy your favorite entertainment
              all in one place.
            </p>

            <div className="flex items-center gap-4 mt-6">
        
              
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Explore
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-red-500 transition">Home</Link></li>
              <li><Link to="/movies" className="hover:text-red-500 transition">Browse Movies</Link></li>
              <li><Link to="/watchlist" className="hover:text-red-500 transition">My Watchlist</Link></li>
              <li><Link to="/profile" className="hover:text-red-500 transition">My Profile</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Categories
            </h3>
            <ul className="space-y-3 text-sm">
              {["Action", "Comedy", "Drama", "Romance", "Thriller"].map(
                (genre) => (
                  <li key={genre}>
                    <Link
                      to={`/movies?genre=${genre}`}
                      className="hover:text-red-500 transition"
                    >
                      {genre}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              About Cineflow
            </h3>
            <p className="text-sm leading-7 mb-4">
              Made for movie lovers who enjoy discovering great stories and
              unforgettable cinematic experiences.
            </p>
            <Link
              to="/movies"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition"
            >
              Explore Movies
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-sm text-center">
            © {currentYear} Cineflow. All rights reserved.
          </p>

          <p className="text-sm flex items-center gap-1">
            Made with <Heart size={15} className="text-red-500 fill-red-500" /> for movie lovers.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 text-sm hover:text-red-500 transition"
          >
            Back to top <ArrowUp size={16} />
          </button>

        </div>
      </div>
    </footer>
  );
}

export default Footer;