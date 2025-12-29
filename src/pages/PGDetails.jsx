import { useParams } from "react-router-dom";
import { mockPGs } from "../data/mockPGs";
import Header from "../components/Header";

export default function PGDetails() {
  const { id } = useParams();
  const pg = mockPGs.find((p) => p.id === id);

  if (!pg) return <p>PG not found</p>;

  return (
    <>
      <Header />
      <main className="p-6 max-w-2xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold">{pg.name}</h2>
        <p>₹{pg.rent} / month</p>
        <p>⭐ {pg.rating}</p>
        <div className="flex gap-4">
          <button className="bg-black text-white px-4 py-2 rounded">
            Call Owner
          </button>
          <button className="border px-4 py-2 rounded">WhatsApp</button>
        </div>
      </main>
    </>
  );
}
