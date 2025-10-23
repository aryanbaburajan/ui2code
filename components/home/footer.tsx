import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-14 px-6 md:px-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
        {/* Logo and description */}
        <div>
          <div className="flex gap-2">
            <img src="/logo.png" className="w-7 h-8"></img>
            <h2 className="text-white font-semibold text-lg mb-3">
              Neonspark.
            </h2>
          </div>
          <p className="text-sm leading-6">
            This membership will help you plan and execute a variety of
            projects.
          </p>
          <div className="mt-6">
            <p className="text-sm font-bold mb-2">Social Link</p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-800 text-white hover:bg-white hover:text-black transition"
              >
                <FaFacebookF size={14} />
              </a>
              <a
                href="#"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-800 text-white hover:bg-white hover:text-black transition"
              >
                <FaTwitter size={14} />
              </a>
              <a
                href="#"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-800 text-white hover:bg-white hover:text-black transition"
              >
                <FaLinkedinIn size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-medium mb-4">Quick Link</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Pricing
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Career
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Extra */}
        <div>
          <h3 className="text-white font-medium mb-4"></h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white">
                Blog
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Blog Single
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Project
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Project Details
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Our Team
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-medium mb-4">Support</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white">
                FAQ'S
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Support Center
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Terms
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-medium mb-4">Contact</h3>
          <p className="text-sm leading-6">
            1901 Thornridge Cir. Shiloh, Hawaii 81063
          </p>
          <p className="text-sm mt-2 mb-6">(684) 555-0102</p>
          <p className="text-sm font-medium mb-2">Subscribe Newsletter</p>
          <div className="flex items-center border-b border-gray-700 pb-2">
            <input
              type="email"
              placeholder="Enter your email."
              className="bg-transparent text-sm outline-none flex-1 text-gray-400 placeholder-gray-500"
            />
            <button className="bg-white text-black rounded-full w-7 h-7 flex items-center justify-center ml-2">
              &gt;
            </button>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 mt-14 border-t border-gray-800 pt-6">
        Copyright © 2025. All Rights Reserved
      </div>
    </footer>
  );
}
