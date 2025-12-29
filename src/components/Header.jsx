export default function Header() {
  return (
    <header className="flex justify-between items-center p-4 bg-white shadow-sm">
      <h1 className="text-xl font-bold">Find A PG</h1>
      <div className="space-x-4">
        <button className="text-sm">Login</button>
        <button className="bg-black text-white px-3 py-1 rounded">
          List Your PG
        </button>
      </div>
    </header>
  );
}
