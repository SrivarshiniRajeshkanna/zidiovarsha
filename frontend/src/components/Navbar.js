export default function Navbar() {
  return (
    <div className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">Excel Analyzer</h1>
      <button onClick={() => {
        localStorage.clear();
        window.location.href = "/";
      }} className="bg-white text-blue-600 px-4 py-1 rounded">Logout</button>
    </div>
  );
}
