import Testimonials from "./Testimonials";
import Hero from "./components/Hero";
import BeforeAfter from "./components/BeforeAfter";
import painter from "./assets/painter.webp";

export default function App() {
  return (
    <div>
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-extrabold text-slate-900">
            Lone Star Elite Painting
          </h1>

          <div className="hidden md:flex gap-8 font-medium">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Services</a>
            <a href="#">Portfolio</a>
            <a href="#">Reviews</a>
            <a href="#">Contact</a>
          </div>

          <button className="bg-red-600 text-white px-5 py-3 rounded-xl font-bold hover:bg-red-700 transition">
            Free Estimate
          </button>
        </div>
      </nav>

      <Hero />

      {/* Trust Badges */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl shadow-lg text-center">
              ⭐ 4.9/5 Google Rating
            </div>

            <div className="p-6 rounded-2xl shadow-lg text-center">
              🛡️ Fully Insured
            </div>

            <div className="p-6 rounded-2xl shadow-lg text-center">
              ⏱️ 10+ Years Experience
            </div>

            <div className="p-6 rounded-2xl shadow-lg text-center">
              🏡 Locally Owned
            </div>
          </div>
        </div>
      </section>

      {/* Premium Services */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-5xl font-bold">
              Our Premium Services
            </h2>

            <p className="mt-4 text-gray-600">
              Complete residential and commercial painting solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:-translate-y-2 transition">
              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
                className="h-64 w-full object-cover"
                alt="Interior Painting"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">
                  Interior Painting
                </h3>

                <p>
                  Elegant finishes for living rooms, bedrooms, kitchens and more.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:-translate-y-4 hover:shadow-2xl transition-all duration-500">
              <img
                src="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80"
                className="h-64 w-full object-cover"
                alt="Exterior Painting"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">
                  Exterior Painting
                </h3>

                <p>
                  Protect and beautify your home's exterior with premium coatings.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:-translate-y-2 transition">
              <img
                src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
                className="h-64 w-full object-cover"
                alt="Cabinet Refinishing"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">
                  Cabinet Refinishing
                </h3>

                <p>
                  Give your kitchen a luxury makeover without replacing cabinets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* About Section */}
<section className="py-24 bg-white">
  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

    <img
      src={painter}
      alt="Painting Team"
      className="rounded-3xl shadow-xl"
    />

    <div>
      <h2 className="text-5xl font-bold mb-6">
        About Lone Star Elite Painting
      </h2>

      <p className="text-lg text-gray-600 leading-8">
        We help North Texas homeowners transform their homes with premium
        interior, exterior and cabinet painting services. Our team focuses
        on quality craftsmanship, clean workspaces and exceptional customer
        service.
      </p>

      <div className="mt-8 flex gap-8">
        <div>
          <h3 className="text-4xl font-bold text-red-600">10+</h3>
          <p>Years Experience</p>
        </div>

        <div>
          <h3 className="text-4xl font-bold text-red-600">500+</h3>
          <p>Projects Completed</p>
        </div>
      </div>
    </div>

  </div>
</section>

<BeforeAfter />

<Testimonials />

{/* Final CTA */}
<section className="py-24 bg-red-600 text-white">
  <div className="max-w-5xl mx-auto text-center px-6">

    <h2 className="text-5xl font-bold">
      Ready To Transform Your Home?
    </h2>

    <p className="mt-6 text-xl">
      Get a free estimate and discover why homeowners trust us.
    </p>

    <div className="mt-10 flex flex-wrap justify-center gap-4">

      <button className="bg-white text-red-600 px-8 py-4 rounded-2xl font-bold">
        Get Free Estimate
      </button>

      <button className="border-2 border-white px-8 py-4 rounded-2xl font-bold">
        Call (214) 930-7551
      </button>

    </div>

  </div>
</section>

{/* Footer */}
<footer className="bg-black text-white py-10">
  <div className="max-w-7xl mx-auto px-6 text-center">

    <h3 className="text-2xl font-bold">
      Lone Star Elite Painting
    </h3>

    <p className="mt-3 text-gray-400">
      Premium Painting Services Across North Texas
    </p>

    <p className="mt-6 text-gray-500">
      © 2026 Lone Star Elite Painting. All Rights Reserved.
    </p>

  </div>
</footer>

</div>
);
}