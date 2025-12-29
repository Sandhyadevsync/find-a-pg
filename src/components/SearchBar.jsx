import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {/* LOCATION INPUT */}
      <input
        className="border px-4 py-3 rounded-lg text-sm
                   placeholder-gray-400
                   focus:outline-none focus:ring-2 focus:ring-indigo-500"
        placeholder="Enter location"
      />

      {/* GENDER SELECT */}
      <select
        defaultValue=""
        className="border px-4 py-3 rounded-lg text-sm text-gray-500"
      >
        <option value="" disabled>
          Select gender
        </option>
        <option value="boys">Boys</option>
        <option value="girls">Girls</option>
        <option value="coliving">Coliving</option>
      </select>

      {/* BUDGET SELECT */}
      <select
        defaultValue=""
        className="border px-4 py-3 rounded-lg text-sm text-gray-500"
      >
        <option value="" disabled>
          Select budget
        </option>
        <option value="8000">Under ₹8,000</option>
        <option value="12000">₹8,000 – ₹12,000</option>
        <option value="15000">Above ₹12,000</option>
      </select>

      {/* CTA */}
      <button
        onClick={() => navigate("/search")}
        className="bg-indigo-600 text-white rounded-lg px-4 py-3
                   font-semibold text-sm hover:bg-indigo-700"
      >
        Search
      </button>
    </div>
  );
}
