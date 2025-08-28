import { useState } from "react";
import a2zMediaLogo from "../assets/a2zmedialogo.svg";
import { Link, useNavigate } from 'react-router-dom';
import { storage } from "../utils/storage.ts";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => { setIsMenuOpen(!isMenuOpen); };
  const closeMenu = () => { setIsMenuOpen(false); };

  const isLoggedIn = !!storage.get<string>('access_token');

  const handleLogout = () => {
    storage.remove('access_token');
    storage.remove('refresh_token');
    navigate('/');
    window.location.reload();
  };

  const navItems = [
    { label: 'Home' },
    { label: 'About Us' },
    { label: 'Services' },
    { label: 'Certifications' },
    { label: 'Recognitions' },
    { label: 'Press Release' },
    { label: 'Blogs', isSelected: true },
  ];

  return (
    <>
      <div className="flex fixed w-full top-0 justify-between items-center dark-grey-background opacity-90 backgrop-blur-xl">
        <div className="flex items-center ml-16">
          <img src={a2zMediaLogo} alt="A2Z Media Logo" className="h-16 w-16" />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center font-semibold text-white">
          <Link
            className="m-4 pink-hover cursor-pointer transition duration-400 ease-in-out"
            to="/"
          >
            Home
          </Link>

          <button className="m-4 pink-hover cursor-pointer transition duration-400 ease-in-out">Services</button>
          <button className="m-4 pink-hover cursor-pointer transition duration-400 ease-in-out">About Us</button>
          <button className="m-4 pink-hover cursor-pointer transition duration-400 ease-in-out">Latest News</button>

          {isLoggedIn && (
            <Link
              to="/submit-blog"
              className="m-4 p-2 border-2 rounded-xl pink-border pink-background cursor-pointer"
            >
              Submit
            </Link>
          )}

          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="m-4 p-2 border-2 rounded-xl pink-border pink-background cursor-pointer"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/auth"
              className="m-4 p-2 border-2 rounded-xl pink-border pink-background cursor-pointer"
            >
              Register
            </Link>
          )}
        </div>

        <div className="mr-16">
          <button 
            onClick={toggleMenu}
            className="text-white p-2 hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`}></span>
              <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* sidebar overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 z-40"
          onClick={closeMenu}
        >
        </div>
      )}

      {/* sidebar */}
      <div className={`fixed top-2 right-2 h-full w-64 transform transition-transform duration-300 ease-in-out z-50 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">

          <div className="flex justify-between p-4">
            <button
              onClick={closeMenu}
              className="text-white p-2 hover:bg-gray-800 rounded-lg transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <div className="flex-1 p-4">
            <div className="flex flex-col space-y-4">
              {navItems.map((item, index) => (
                <button
                  key={index}
                  className={`text-white text-left py-3 px-4 transition-colors border-b border-gray-700 
                  relative
                  before:content-[''] before:absolute before:left-4 before:opacity-0
                  hover:before:content-['#'] hover:before:opacity-100
                  ${
                    item.isSelected ? "before:content-[\'#\'] before:opacity-100" : "pink-hover"
                  }`}
                >
                  <span className="pl-4 block">{item.label}</span>
                </button>
              ))}
              
              {/* submit button on mobile */}
              {isLoggedIn && (
                <Link
                  to="/submit-blog"
                  className="text-white text-left py-3 px-4 rounded-lg transition-colors pink-background border-2 pink-border text-center"
                  onClick={closeMenu}
                >
                  Submit
                </Link>
              )}
              
              {isLoggedIn ? (
                <button
                  className="text-white text-left py-3 px-4 rounded-lg transition-colors pink-background border-2 pink-border mt-4 text-center"
                  onClick={() => {
                    handleLogout();
                    closeMenu();
                  }}
                >
                  Logout
                </button>
              ) : (
                <Link
                  to="/auth"
                  className="text-white text-left py-3 px-4 rounded-lg transition-colors pink-background border-2 pink-border mt-4 text-center"
                  onClick={closeMenu}
                >
                  Register
                </Link>
              )}
            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default Navbar;
