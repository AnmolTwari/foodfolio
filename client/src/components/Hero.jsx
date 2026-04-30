function Hero() {
  return (
    <section
      id="home"
      className="h-screen bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4')] bg-cover bg-center flex items-center justify-center"
    >
      <div className="bg-black/70 p-8 rounded-xl text-center text-white max-w-xl">
        <h1 className="text-5xl font-bold text-yellow-400 mb-4">
          Kittu Bite
        </h1>

        <p className="text-xl mb-4">
          Cafe & Restaurant
        </p>

        <p className="mb-6">
          A Complete Chinese Cuisine With Dine-In Facility
        </p>

        <a
          href="https://instagram.com/kittubitejalalpur"
          target="_blank"
        >
          <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold">
            Order Now
          </button>
        </a>
      </div>
    </section>
  )
}

export default Hero