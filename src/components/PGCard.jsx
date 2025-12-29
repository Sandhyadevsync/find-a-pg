import { Link } from "react-router-dom";

export default function PGCard({ pg }) {
  return (
    <div className="border rounded p-4 space-y-1">
      <h3 className="font-semibold">{pg.name}</h3>
      <p className="text-sm">
        ₹{pg.rent} • {pg.distance} km
      </p>
      <p className="text-sm">⭐ {pg.rating}</p>
      <Link
        to={`/pg/${pg.id}`}
        className="inline-block mt-2 text-sm text-blue-600"
      >
        View Details →
      </Link>
    </div>
  );
}
