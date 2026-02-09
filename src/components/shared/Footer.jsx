import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-white dark:bg-blue-900 text-gray-700 dark:text-gray-200 shadow-inner f">
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        {/* Logo */}
        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold text-blue-600 dark:text-gray-100">
            NewsApp
          </h2>
          <p className="text-sm mt-2 opacity-80">
            Stay updated with the latest news.
          </p>
        </div>

        {/* Links */}
        <div className="flex justify-center gap-6 flex-wrap">
          <Link to="/" className="hover:text-blue-600 dark:hover:text-white">
            Home
          </Link>
          <Link
            to="/business"
            className="hover:text-blue-600 dark:hover:text-white"
          >
            Business
          </Link>
          <Link
            to="/technology"
            className="hover:text-blue-600 dark:hover:text-white"
          >
            Technology
          </Link>
          <Link
            to="/sports"
            className="hover:text-blue-600 dark:hover:text-white"
          >
            Sports
          </Link>
        </div>

        {/* Social */}
        <div className="flex justify-center md:justify-end gap-4 text-lg">
          <a href="#" className="hover:text-blue-600 dark:hover:text-white">
            <FaGithub />
          </a>
          <a href="#" className="hover:text-blue-600 dark:hover:text-white">
            <FaLinkedin />
          </a>
          <a href="#" className="hover:text-blue-600 dark:hover:text-white">
            <FaTwitter />
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200 dark:border-blue-700 text-center py-4 text-sm opacity-80">
        © {new Date().getFullYear()} NewsApp. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
