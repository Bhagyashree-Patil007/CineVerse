// export const About = () => {
//   return <h1>About Page</h1>;
// };


export const About = () => {
  return (
    <section className="bg-slate-950 text-white">
      {/* Hero Section */}
      <div className="relative h-[350px] flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative text-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About MovieVerse
          </h1>
          <p className="text-lg text-gray-300">
            Unlimited Entertainment. Anytime. Anywhere.
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
            <h2 className="text-2xl font-semibold mb-4">🎬 Who We Are</h2>
            <p className="text-gray-400">
              MovieVerse is a next-generation streaming platform delivering
              the latest movies, trending web series, and exclusive originals
              in high quality.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
            <h2 className="text-2xl font-semibold mb-4">🚀 Our Mission</h2>
            <p className="text-gray-400">
              Our mission is to create a seamless and immersive entertainment
              experience with smooth streaming and user-friendly design.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
            <h2 className="text-2xl font-semibold mb-4">🌟 Why Choose Us?</h2>
            <ul className="text-gray-400 space-y-2">
              <li>✔ Unlimited Movies & Shows</li>
              <li>✔ HD & 4K Streaming</li>
              <li>✔ Regular Content Updates</li>
              <li>✔ Secure & Fast Platform</li>
            </ul>
          </div>

        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center mt-16">
          <div>
            <h3 className="text-3xl font-bold text-red-500">1000+</h3>
            <p className="text-gray-400">Movies</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-red-500">500+</h3>
            <p className="text-gray-400">TV Shows</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-red-500">1M+</h3>
            <p className="text-gray-400">Users</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-red-500">24/7</h3>
            <p className="text-gray-400">Streaming</p>
          </div>
        </div>

      </div>
    </section>
  );
};