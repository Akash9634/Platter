import logoBlack from "../assets/logo/logo-black.png";

function HomeAlt() {
  return (
    <div className="bg-white text-gray-800">

      {/* NAVBAR */}
      <nav className="w-full border-b bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <img
            src={logoBlack}
            alt="ThePlatter.in"
            className="h-12"
          />

          <div className="hidden md:flex gap-10 font-medium text-gray-700">

            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>

          </div>

        </div>
      </nav>



      {/* HERO */}
      <section className="relative h-[85vh] flex items-center justify-center text-white">

        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
          alt="Restaurant interior"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative text-center max-w-4xl mx-auto px-6">

          <h1 className="text-4xl md:text-6xl font-semibold leading-tight">
            Build Profitable Hospitality Brands
          </h1>

          <p className="mt-6 text-lg text-gray-200 leading-relaxed">
            From concept to launch, ThePlatter.in helps restaurants,
            cafés and cloud kitchens create scalable and profitable
            hospitality businesses.
          </p>

          <a
            href="#contact"
            className="inline-block mt-8 bg-gold text-black px-10 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition"
          >
            Start Your Project
          </a>

        </div>

      </section>



      {/* SERVICES */}
      <section id="services" className="py-28 bg-gray-50">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-semibold text-center mb-16">
            Our Hospitality Expertise
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            <div className="p-8 border rounded-xl hover:shadow-xl hover:-translate-y-1 transition duration-300 bg-white">

              <h3 className="text-xl font-semibold mb-4">
                Restaurant Setup
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Complete planning and setup for restaurants and cafés.
              </p>

            </div>


            <div className="p-8 border rounded-xl hover:shadow-xl hover:-translate-y-1 transition duration-300 bg-white">

              <h3 className="text-xl font-semibold mb-4">
                Cloud Kitchen Consulting
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Build delivery-first food brands with optimized operations.
              </p>

            </div>


            <div className="p-8 border rounded-xl hover:shadow-xl hover:-translate-y-1 transition duration-300 bg-white">

              <h3 className="text-xl font-semibold mb-4">
                Menu Engineering
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Design profitable menus with proper food costing.
              </p>

            </div>

          </div>

        </div>

      </section>



      {/* PROJECT GALLERY */}
      <section id="projects" className="bg-gray-100 py-28">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-semibold text-center mb-16">
            Recent Hospitality Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
              alt="Restaurant interior"
              className="rounded-xl h-64 w-full object-cover"
            />

            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
              alt="Fine dining dish"
              className="rounded-xl h-64 w-full object-cover"
            />

            <img
              src="https://images.unsplash.com/photo-1529042410759-befb1204b468"
              alt="Food dish"
              className="rounded-xl h-64 w-full object-cover"
            />

          </div>

        </div>

      </section>



      {/* CTA */}
      <section id="contact" className="py-28 text-center bg-gray-50">

        <h2 className="text-4xl font-semibold">
          Let's Build Your Food Venture
        </h2>

        <p className="mt-4 text-gray-600">
          Speak with our consultants and turn your concept into reality.
        </p>

        <a
          href="mailto:keshavarora@theplatter.in"
          className="inline-block mt-8 bg-black text-white px-8 py-4 rounded-full hover:scale-105 transition"
        >
          Contact Us
        </a>

      </section>



      {/* FOOTER */}
      <footer className="bg-black text-white text-center py-14">

        <p className="text-sm text-gray-400">
          © 2026 ThePlatter.in
        </p>

      </footer>

    </div>
  );
}

export default HomeAlt;