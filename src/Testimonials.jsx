export default function Testimonials() {
  const reviews = [
    {
      name: "Sarah Johnson",
      text: "Outstanding work! Our home looks brand new. The crew was professional and finished ahead of schedule."
    },
    {
      name: "Michael Davis",
      text: "Excellent communication and flawless painting. Highly recommend for anyone in North Texas."
    },
    {
      name: "Jennifer Wilson",
      text: "Our cabinets look like they came straight from a luxury showroom."
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold">
            What Homeowners Say
          </h2>

          <p className="mt-4 text-gray-600">
            Trusted by families across Prosper, Celina and Frisco.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-xl"
            >
              <div className="text-yellow-500 text-xl mb-4">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-600 mb-6">
                "{review.text}"
              </p>

              <h3 className="font-bold">
                {review.name}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
