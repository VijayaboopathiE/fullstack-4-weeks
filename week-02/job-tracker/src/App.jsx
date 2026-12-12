import { useState } from "react";

function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [activePage, setActivePage] = useState("");


  function toggleSidebar() {
    setCollapsed(prev => !prev);
    console.log("Sidebar button clicked");
  }
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="flex justify-between items-center p-4 bg-gray-300">
        <h1 className="text-3xl font-bold text-blue-600" onClick={()=>setActivePage("")}>
          Job Tracker
        </h1>
        <button className="bg-green-600 text-white p-4 rounded-lg">
          Add Job
        </button>
      </nav>
      <div className="flex flex-1">

        <aside className={`${collapsed ? "w-16" : "w-60"} bg-blue-900 text-white p-4`}>
          <button
            className="text-2xl cursor-pointer mb-4"
            onClick={toggleSidebar}>
            ☰
          </button>
          <button className="w-full text-left p-2 rounded-lg hover:bg-blue-700 cursor-pointer"
            onClick={() => setActivePage("Tracking")}>
            {collapsed ? "T" : "Tracking"}</button>
          <button className="w-full text-left p-2 rounded-lg hover:bg-blue-700 cursor-pointer"
            onClick={() => setActivePage("Job List")}>
            {collapsed ? "J" : "Job List"}</button>
        </aside>

        <main className="flex-1 p-6">
          {
            activePage === "" && <h2>Homepage</h2>
          }
          {
            activePage === "Tracking" && <h2>Tracking</h2>
          }
          {
            activePage === "Job List" && <h2>Job List</h2>
          }
        </main>
      </div>
    </div>
  );
}

export default App;