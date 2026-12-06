import cafeInterior from "../assets/experience/Cafe_interior.jpg";
import dish1 from "../assets/experience/Dish1.jpg";
import dish2 from "../assets/experience/Dish2.jpg";
// Ensure the existing 4th photo is also downloaded locally to wipe out the Unsplash payload
import existingInterior from "../assets/experience/restaurant.jpg"; 

function VisualShowcase() {
  return (
    <section className="py-20 bg-primaryDark">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl md:text-4xl text-white font-semibold text-center mb-12">
          Crafted Hospitality Experiences
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          {/* Replaced Seaside Photo */}
          <img
            src={cafeInterior}
            alt="New Cafe Interior"
            loading="lazy"
            width="400"
            height="300"
            className="rounded-2xl object-cover h-60 w-full"
          />

          {/* Replaced Meat Dish 1 */}
          <img
            src={dish1}
            alt="Platter Signature Dish 1"
            loading="lazy"
            width="400"
            height="300"
            className="rounded-2xl object-cover h-60 w-full"
          />

          {/* Replaced Meat Dish 2 */}
          <img
            src={dish2}
            alt="Platter Signature Dish 2"
            loading="lazy"
            width="400"
            height="300"
            className="rounded-2xl object-cover h-60 w-full"
          />

          {/* The existing interior photo that remains (Now Local) */}
          <img
            src={existingInterior}
            alt="Restaurant ambience"
            loading="lazy"
            width="400"
            height="300"
            className="rounded-2xl object-cover h-60 w-full"
          />

        </div>

      </div>
    </section>
  );
}

export default VisualShowcase;