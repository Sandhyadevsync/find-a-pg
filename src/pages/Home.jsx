import Header from "../components/Header";
import SearchBar from "../components/SearchBar";

export default function Home() {
  return (
    <>
      <Header />

      {/* HERO */}
      <section className="relative bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Find the Perfect PG <br /> Near You
          </h1>
          <p className="mt-4 text-lg text-indigo-100 max-w-xl">
            Verified PGs • Zero Brokerage • Direct Owner Contact
          </p>
        </div>

        {/* SEARCH CARD */}
        <div className="absolute left-1/2 -bottom-20 transform -translate-x-1/2 w-full px-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl mx-auto p-6">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* SPACER */}
      <div className="h-28"></div>

      {/* POPULAR LOCATIONS */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6">Popular Locations</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Koramangala", "HSR Layout", "Whitefield", "BTM"].map((area) => (
            <div
              key={area}
              className="border rounded-lg p-6 hover:shadow-lg cursor-pointer transition"
            >
              <p className="font-semibold">{area}</p>
              <p className="text-sm text-gray-500">200+ PGs</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-gray-50 py-14">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold mb-10 text-center">
            Why Find A PG?
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <Feature
              title="Verified Listings"
              desc="Real PGs claimed by owners. No fake data."
            />
            <Feature
              title="No Brokerage"
              desc="Direct contact with PG owners."
            />
            <Feature title="Fast & Easy" desc="Find PGs in under 30 seconds." />
          </div>
        </div>
      </section>

      {/* OWNER CTA */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-black text-white rounded-xl p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold">Own a PG?</h3>
            <p className="text-gray-300 mt-2">
              Get more leads by listing your PG for free
            </p>
          </div>
          <button className="bg-white text-black px-6 py-3 rounded font-medium">
            List Your PG
          </button>
        </div>
      </section>
    </>
  );
}

function Feature({ title, desc }) {
  return (
    <div>
      <h4 className="font-semibold text-lg">{title}</h4>
      <p className="text-gray-600 mt-2">{desc}</p>
    </div>
  );
}
