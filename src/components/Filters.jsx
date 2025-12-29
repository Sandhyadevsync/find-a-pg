export default function Filters() {
  return (
    <div className="space-y-4">
      <div>
        <p className="font-medium">Gender</p>
        <label>
          <input type="checkbox" /> Boys
        </label>
        <br />
        <label>
          <input type="checkbox" /> Girls
        </label>
      </div>

      <div>
        <p className="font-medium">Amenities</p>
        <label>
          <input type="checkbox" /> AC
        </label>
        <br />
        <label>
          <input type="checkbox" /> WiFi
        </label>
      </div>
    </div>
  );
}
