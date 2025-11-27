

function Hero() {
  return (
    <div className="hero h-[100vh] relative flex flex-col justify-center items-center text-center px-4 md:px-0 overflow-hidden">
      
      {/* Heading */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 animate-fadeUp">
        Welcome to Ecommerities
      </h1>

      {/* Subtext */}
      <p className="text-lg md:text-2xl text-gray-200 mb-8 max-w-xl animate-fadeUp delay-200">
        Discover premium products with amazing deals. Boost your online shopping experience now!
      </p>

      {/* Button */}
      <button className="bg-gradient-to-r from-blue-400 to-cyan-400 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all animate-bounce">
        Get Started
      </button>

      {/* Floating circles */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500 rounded-full opacity-30 animate-floating-slow"></div>
      <div className="absolute bottom-20 right-20 w-32 h-32 bg-cyan-400 rounded-full opacity-20 animate-floating-fast"></div>
      <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-purple-500 rounded-full opacity-10 animate-floating-medium"></div>

    </div>
  );
}

export default Hero;
