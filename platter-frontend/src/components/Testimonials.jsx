function Testimonials() {
  return (
    <section className="py-32 bg-cream">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-4xl md:text-5xl font-serif">
          Trusted by <span className="text-gold">Hospitality Leaders</span>
        </h2>

        <p className="mt-6 text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Restaurateurs and hospitality investors trust ThePlatter.in
          to architect profitable and scalable ventures.
        </p>

        <div className="mt-20 grid md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transform transition duration-300">
            <p className="text-gray-700 leading-relaxed">
              “ThePlatter.in transformed our chaotic startup idea into a structured,
              high-performing operation.”
            </p>
            <h4 className="mt-6 font-semibold">Rahul Verma</h4>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transform transition duration-300">
            <p className="text-gray-700 leading-relaxed">
              “Their menu engineering alone covered our consultancy investment within three months.”
            </p>
            <h4 className="mt-6 font-semibold">Priya Desai</h4>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transform transition duration-300">
            <p className="text-gray-700 leading-relaxed">
              “Professional, strategic, and result-oriented. They execute, not just advise.”
            </p>
            <h4 className="mt-6 font-semibold">Amit Shah</h4>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Testimonials;
