import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="fixed top-0 w-full z-50 shadow-sm">
      <div className="bg-gray-100 py-2 px-6 lg:px-20 flex justify-between items-center text-[12px] md:text-sm text-gray-600 border-b border-gray-200">
        <div className="flex gap-4 md:gap-6">
          <span className="flex items-center gap-1">
            <span className="text-amber-600">📞</span> +97142733033
          </span>
          <span className="hidden sm:flex items-center gap-1">
            <span className="text-amber-600">✉️</span> info@dam-con.com
          </span>
          <span className="hidden lg:flex items-center gap-1">
            <span className="text-amber-600">⏰</span> Mon-Fri: 8am - 8pm
          </span>
        </div>
        <div className="flex gap-4 font-bold">
          <a href="#" className="hover:text-amber-600">f</a>
          <a href="#" className="hover:text-amber-600">in</a>
          <a href="#" className="hover:text-amber-600">t</a>
        </div>
      </div>

      <nav className="bg-white py-3 px-6 lg:px-20 flex justify-between items-center">
        <div className="flex items-center">
          <Link to="/">
            <img 
              src="https://dashboard.dam-con.com/media/header/logo-removebg-preview_X9MDqnW.png" 
              alt="DAM Construction Logo" 
              className="h-12 md:h-16 w-auto object-contain transition-transform hover:scale-105" 
            />
          </Link>
        </div>
        <div className="hidden md:flex gap-8 font-bold text-gray-700 uppercase text-[13px] tracking-wide">
          <Link to="/" className="text-amber-500 border-b-2 border-amber-500 pb-1">Home</Link>
          <Link to="/about" className="hover:text-amber-500 transition-colors">About</Link>
          <Link to="/team" className="hover:text-amber-500 transition-colors">Our Team</Link>
          <Link to="/projects" className="hover:text-amber-500 transition-colors">Projects</Link>
          <Link to="/contact" className="hover:text-amber-500 transition-colors">Contact Us</Link>
        </div>

        <Link to="/contact">
          <button className="bg-amber-400 hover:bg-amber-500 text-white px-6 py-3 rounded-md font-bold text-sm transition-all shadow-md flex items-center gap-2">
            Contact Us <span className="text-xs">↗</span>
          </button>
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;