function TrustBar() {
  return (
    <section className="bg-cream py-12 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 text-center gap-8">
        
        <div className="border-r border-gray-200 last:border-r-0">
          <h2 className="text-3xl font-serif text-gold">50+</h2>
          <p className="mt-2 text-sm uppercase tracking-wide">
            Successful Launches
          </p>
        </div>

        <div className="border-r border-gray-200 last:border-r-0">
          <h2 className="text-3xl font-serif text-gold">₹10Cr+</h2>
          <p className="mt-2 text-sm uppercase tracking-wide">
            Client Revenue Engineered
          </p>
        </div>

        <div className="border-r border-gray-200 last:border-r-0">
          <h2 className="text-3xl font-serif text-gold">7-Step</h2>
          <p className="mt-2 text-sm uppercase tracking-wide">
            Execution Model
          </p>
        </div>

        <div>
          <h2 className="text-3xl font-serif text-gold">End-to-End</h2>
          <p className="mt-2 text-sm uppercase tracking-wide">
            Turnkey Solutions
          </p>
        </div>

      </div>
    </section>
  );
}

export default TrustBar;
