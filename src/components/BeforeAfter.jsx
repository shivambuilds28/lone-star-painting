export default function BeforeAfter() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold">
            See The Transformation
          </h2>

          <p className="text-gray-600 mt-4">
            Real painting projects completed for North Texas homeowners.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-gray-100 rounded-3xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
              alt="Before"
              className="w-full h-96 object-cover"
            />
            <div className="p-6">
              <span className="bg-red-600 text-white px-4 py-2 rounded-full">
                BEFORE
              </span>
            </div>
          </div>

          <div className="bg-gray-100 rounded-3xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80"
              alt="After"
              className="w-full h-96 object-cover"
            />
            <div className="p-6">
              <span className="bg-green-600 text-white px-4 py-2 rounded-full">
                AFTER
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}