import Header from "../components/Header";
import Filters from "../components/Filters";
import PGCard from "../components/PGCard";
import { mockPGs } from "../data/mockPGs";

export default function Search() {
  return (
    <>
      <Header />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
        <aside className="md:col-span-1 border p-4 rounded">
          <Filters />
        </aside>
        <section className="md:col-span-3 space-y-4">
          {mockPGs.map((pg) => (
            <PGCard key={pg.id} pg={pg} />
          ))}
        </section>
      </div>
    </>
  );
}
