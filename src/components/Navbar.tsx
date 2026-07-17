import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md py-4 border-b border-white/8">
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link href="/" className="text-white font-bold text-xl">
            Ondust
          </Link>
        </div>
        
        {/* Navigation Links - Centered */}
        <div className="flex-1 flex justify-center">
          <div className="hidden md:flex items-center gap-8">
            <Link href="/products" className="text-white/80 hover:text-white transition-colors duration-300">
              Products
            </Link>
            <Link href="/solutions" className="text-white/80 hover:text-white transition-colors duration-300">
              Solutions
            </Link>
            <Link href="/developers" className="text-white/80 hover:text-white transition-colors duration-300">
              Developers
            </Link>
            <Link href="/about" className="text-white/80 hover:text-white transition-colors duration-300">
              About
            </Link>
          </div>
        </div>
        
        {/* Auth Buttons */}
        <div className="flex-shrink-0 flex items-center">
          <Link 
            href="/sign-in" 
            className="inline-block px-4 py-2 text-white/90 hover:text-white rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap mr-3"
          >
            Sign In
          </Link>
          <Link 
            href="/sign-up" 
            className="inline-block px-4 py-2 bg-white text-black rounded-full text-sm font-semibold transition-all duration-300 hover:bg-gray-200 whitespace-nowrap"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 