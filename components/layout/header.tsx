import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header>
      {/* Top Bar */}
      <div className="bg-blue-600 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-2 hover:text-blue-200">
              <i className="fas fa-phone"></i>
              <span>+855 92 800 801</span>
            </a>
            <a href="#" className="flex items-center gap-2 hover:text-blue-200">
              <i className="fas fa-envelope"></i>
              <span>info@peanech.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-blue-200" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="hover:text-blue-200" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="hover:text-blue-200" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="#" className="hover:text-blue-200" aria-label="Telegram">
              <i className="fab fa-telegram"></i>
            </a>
            <a href="#" className="hover:text-blue-200" aria-label="YouTube">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-white shadow-sm py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            Peanech<span className="text-green-600">.com</span>
          </Link>

          <nav className="hidden md:flex gap-8">
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Buy</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Rent</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Commercial</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">New Developments</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Agents</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">News</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button variant="outline">Log In</Button>
            <Button className="bg-blue-600 hover:bg-blue-700">Sign Up</Button>
          </div>

          <button className="md:hidden" aria-label="Toggle menu">
            <i className="fas fa-bars text-xl"></i>
          </button>
        </div>
      </div>
    </header>
  );
}