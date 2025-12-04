import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-4 relative">
              Peanech.com
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-blue-600"></span>
            </h3>
            <p className="text-gray-400 mb-6">
              Cambodia&apos;s leading real estate platform connecting buyers, sellers, and agents.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white" aria-label="Facebook">
                <i className="fab fa-facebook-f text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white" aria-label="Twitter">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white" aria-label="Telegram">
                <i className="fab fa-telegram text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white" aria-label="YouTube">
                <i className="fab fa-youtube text-xl"></i>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6 relative">
              Quick Links
              <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-blue-600"></span>
            </h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-400 hover:text-white flex items-center gap-2"><i className="fas fa-angle-right"></i>Home</Link></li>
              <li><Link href="/properties" className="text-gray-400 hover:text-white flex items-center gap-2"><i className="fas fa-angle-right"></i>Properties</Link></li>
              <li><Link href="/agents" className="text-gray-400 hover:text-white flex items-center gap-2"><i className="fas fa-angle-right"></i>Agents</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white flex items-center gap-2"><i className="fas fa-angle-right"></i>About Us</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white flex items-center gap-2"><i className="fas fa-angle-right"></i>Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6 relative">
              Services
              <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-blue-600"></span>
            </h3>
            <ul className="space-y-3">
              <li><Link href="/buy" className="text-gray-400 hover:text-white flex items-center gap-2"><i className="fas fa-angle-right"></i>Buy Property</Link></li>
              <li><Link href="/rent" className="text-gray-400 hover:text-white flex items-center gap-2"><i className="fas fa-angle-right"></i>Rent Property</Link></li>
              <li><Link href="/commercial" className="text-gray-400 hover:text-white flex items-center gap-2"><i className="fas fa-angle-right"></i>Commercial</Link></li>
              <li><Link href="/new-developments" className="text-gray-400 hover:text-white flex items-center gap-2"><i className="fas fa-angle-right"></i>New Developments</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-white flex items-center gap-2"><i className="fas fa-angle-right"></i>Property Management</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6 relative">
              Contact Info
              <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-blue-600"></span>
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-gray-400">
                <i className="fas fa-map-marker-alt mt-1"></i>
                <span>Phnom Penh, Cambodia</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fas fa-phone"></i>
                <a href="tel:+85592800801" className="text-gray-400 hover:text-white">+855 92 800 801</a>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <i className="fas fa-envelope"></i>
                <a href="mailto:info@peanech.com" className="text-gray-400 hover:text-white">info@peanech.com</a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Peanech.com. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}