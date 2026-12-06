function CaseStudies() {
  return (
    <section id="portfolio" className="py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-4xl md:text-5xl font-semibold">
          Built for <span className="text-gold">Performance</span>.
        </h2>

        <p className="mt-6 text-gray-700 max-w-2xl mx-auto leading-relaxed">
          We don’t just design spaces — we engineer profitable hospitality systems.
        </p>

        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-10 text-left">

          {/* Card 1 */}
<div className="bg-white rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-xl transition duration-300 overflow-hidden">            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
              alt="Premium fine dining restaurant interior layout"
              className="h-52 w-full object-cover"
            />
            <div className="p-8">
              <h3 className="text-xl font-semibold">
                The Golden Oak
              </h3>
              <p className="mt-4 text-gray-600">
                Fine-dining concept engineered for operational efficiency.
              </p>
              <ul className="mt-6 space-y-3 text-gray-700">
                <li>✔ 14% reduction in food cost</li>
                <li>✔ 22% workflow efficiency improvement</li>
                <li>✔ Break-even in 8 months</li>
              </ul>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transform transition duration-300 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1528605248644-14dd04022da1"
              alt="Modern boutique cafe interior with customers"
              className="h-52 w-full object-cover"
            />
            <div className="p-8">
              <h3 className="text-xl font-semibold">
                Urban Brew Café
              </h3>
              <p className="mt-4 text-gray-600">
                Boutique café brand structured for multi-location scalability.
              </p>
              <ul className="mt-6 space-y-3 text-gray-700">
                <li>✔ 18% increase in average ticket size</li>
                <li>✔ SOP system for expansion</li>
                <li>✔ Optimized menu pricing strategy</li>
              </ul>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transform transition duration-300 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
              alt="High efficiency cloud kitchen food preparation setup"
              className="h-52 w-full object-cover"
            />
            <div className="p-8">
              <h3 className="text-xl font-semibold">
                Cloud Kitchen X
              </h3>
              <p className="mt-4 text-gray-600">
                Delivery-first kitchen built for high-margin efficiency.
              </p>
              <ul className="mt-6 space-y-3 text-gray-700">
                <li>✔ 30% reduction in prep time</li>
                <li>✔ Optimized aggregator visibility</li>
                <li>✔ Compact high-output kitchen model</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default CaseStudies;