import React from 'react';

function Footer() {
  return (
    <footer className="bg-white text-gray-800 mt-10 border-t">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Logo / About */}
        <div>
          <h2 className="text-2xl font-bold mb-3 text-black">MyStore</h2>
          <p className="text-gray-600">
            Your one-stop shop for latest tech products. Quality guaranteed.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3 text-black">Quick Links</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="hover:text-black cursor-pointer">Home</li>
            <li className="hover:text-black cursor-pointer">Products</li>
            <li className="hover:text-black cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-xl font-semibold mb-3 text-black">Follow Us</h3>
          <div className="flex space-x-4 text-gray-600">
            <span className="hover:text-blue-500 cursor-pointer">Facebook</span>
            <span className="hover:text-pink-500 cursor-pointer">Instagram</span>
            <span className="hover:text-blue-400 cursor-pointer">Twitter</span>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t text-center py-4 text-gray-500">
        © 2026 MyStore. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;