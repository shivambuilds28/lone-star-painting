export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(rgba(15,39,68,.75),rgba(15,39,68,.75)), url('https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1800&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 text-white">
        <span className="bg-yellow-400 text-black px-4 py-2 rounded-full font-bold">
          ★ 100+ Five-Star Reviews
        </span>

        <h1 className="text-4xl md:text-6xl font-extrabold mt-8 max-w-4xl leading-tight animate-pulse">
          Luxury Painting Services For Beautiful Texas Homes
        </h1>

        <p className="mt-6 text-xl md:text-2xl text-slate-200 max-w-3xl">
          Interior Painting, Exterior Painting, Cabinet Refinishing and
          Commercial Painting across Prosper, Celina, Frisco and North Texas.
        </p>

        <div className="flex flex-wrap gap-4 mt-10">
          <button className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-xl font-bold text-lg">
            Get Free Estimate
          </button>

          <button className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold text-lg">
            Call (214) 930-7551
          </button>
        </div>

        <div className="flex flex-wrap gap-8 mt-12 text-center">

  <div>
    <h3 className="text-4xl font-bold text-yellow-400">
      500+
    </h3>
    <p className="text-slate-200">
      Projects Completed
    </p>
  </div>

  <div>
    <h3 className="text-4xl font-bold text-yellow-400">
      10+
    </h3>
    <p className="text-slate-200">
      Years Experience
    </p>
  </div>

  <div>
    <h3 className="text-4xl font-bold text-yellow-400">
      4.9★
    </h3>
    <p className="text-slate-200">
      Google Rating
    </p>
  </div>

</div>

      </div>
    </section>
  )
}