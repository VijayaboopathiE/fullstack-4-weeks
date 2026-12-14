import { useState } from "react";

function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [activePage, setActivePage] = useState("");
  const [formState, setFormState] = useState(false);
  const [jobForm, setJobForm] = useState({
    companyName: "",
    jobTitle: "",
    location: "",
    salary: "",
    description: "",
    status: "Applied"
  });

  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const[searchText,setSearchText]=useState("");


  function toggleSidebar() {
    setCollapsed(prev => !prev);
    console.log("Sidebar button clicked");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (jobForm.companyName.trim() === "" || jobForm.description.trim() === "" || jobForm.jobTitle.trim() === "" || jobForm.location.trim() === "") {
      alert("Enter Valid Details");
      return;
    }
    if (jobForm.salary.trim() < 1) {
      alert("Enter Valid Salary");
      return;
    }
    setJobs(prev => [...prev, jobForm]);
    console.log(jobForm);

    setJobForm({
      companyName: "",
      jobTitle: "",
      location: "",
      salary: "",
      description: "",
      status: "Applied"
    });
    console.log(jobs);

  }
  return (
    <div className="min-h-screen flex flex-col">

      <nav className="flex justify-between items-center p-4 bg-gray-300">

        <h1 className="text-3xl font-bold text-blue-600" onClick={() => { setActivePage(""); setFormState(false); }}>
          Job Tracker
        </h1>
        <input value={searchText} className="bg-white w-63 p-3 border border-gray-300 rounded-lg" placeholder="Search jobs..." onChange={(e)=>setSearchText(e.target.value)}></input>

        <button className="bg-green-600 text-white p-4 rounded-lg" onClick={() => setFormState(true)}>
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
            onClick={() => { setActivePage("Tracking"); setFormState(false); }}>
            {collapsed ? "T" : "Tracking"}</button>

          <button className="w-full text-left p-2 rounded-lg hover:bg-blue-700 cursor-pointer"
            onClick={() => { setActivePage("Job List"); setFormState(false); }}>
            {collapsed ? "J" : "Job List"}</button>
        </aside>

        <main className="flex-1 p-6">
          {
            activePage === "" && !formState && <h2>Homepage</h2>
          }
          {
            activePage === "Tracking" && !formState && <>
              <h2>Application Tracking</h2>
              <div className="grid grid-cols-2 gap-4 w-full mt-4">
                <div className="p-6 rounded-xl shadow-sm text-center space-y-2 bg-gray-200 text-gray-900">
                  <p className="text-base font-medium">Total Jobs: </p>
                  <p className="text-3xl font-bold">{jobs.length}</p>
                </div>

                <div className="p-6 rounded-xl shadow-sm text-center space-y-2 bg-blue-200 text-blue-900">
                  <p className="text-base font-medium">Applied: </p>
                  <p className="text-3xl font-bold">{jobs.filter(job => job.status === "Applied").length}</p>
                </div>

                <div className="p-6 rounded-xl shadow-sm text-center space-y-2 bg-yellow-200 text-yellow-900 ">
                  <p className="text-base font-medium">Interview: </p>
                  <p className="text-3xl font-bold">{jobs.filter(job => job.status === "Interview").length}</p>
                </div>

                <div className="p-6 rounded-xl shadow-sm text-center space-y-2 bg-green-200 text-green-900 ">
                  <p className="text-base font-medium">Selected: </p>
                  <p className="text-3xl font-bold">{jobs.filter(job => job.status === "Selected").length}</p>
                </div>

                <div className="p-6 rounded-xl shadow-sm text-center space-y-2 col-span-2 justify-self-center w-1/2 bg-red-200 text-red-900 ">
                  <p className="text-base font-medium">Rejected: </p>
                  <p className="text-3xl font-bold">{jobs.filter(job => job.status === "Rejected").length}</p>
                </div>

              </div>
            </>
          }

          {
            activePage === "Job List" && !formState && !selectedJob && <>
              <h2>Job List</h2>
              {
                jobs.map((job, index) => (
                  <div key={index} className="bg-white max-w-[400px] p-5 rounded-xl border border-gray-200 space-y-4 mb-4 shadow-sm">
                    <h2 className="text-xl font-bold text-blue-900">{job.companyName}</h2>
                    <p className="text-base font-medium text-gray-900">{job.jobTitle}</p>
                    <p className="text-sm text-gray-500">{job.location}</p>
                    <p className="text-lg font-bold text-green-600">₹ {job.salary}</p>
                    <p className="text-sm bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded-md inline-block">{job.status}</p>
                    <button className="bg-blue-600 text-white p-2 rounded-lg cursor-pointer hover:bg-blue-700" onClick={() => setSelectedJob(job)}>View Details</button>
                  </div>
                ))
              }
            </>
          }
          {activePage === "Job List" && !formState && selectedJob && (
            <div className="bg-white max-w-[700px] p-6 rounded-xl shadow-sm border border-gray-200 space-y-4">
              <h2 className="text-2xl font-bold text-blue-900">{selectedJob.companyName}</h2>
              <p className="text-lg font-medium text-gray-900">{selectedJob.jobTitle}</p>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Job Description</h3>
              <p className="text-base text-gray-700 leading-relaxed whitespace-pre-wrap">{selectedJob.description}</p>
              <button className="bg-gray-800 text-white p-3 rounded-xl" onClick={() => setSelectedJob(null)}>Back to Job List</button>
            </div>
          )}
          {
            formState && (
              <form className="flex flex-col bg-white max-w-[600px] p-6 rounded-xl shadow-sm gap-4 " onSubmit={handleSubmit}>
                <h2 className="text-2xl font-bold">Add New Job</h2>

                <label className="font-medium">Company Name</label>
                <input className="border border-gray-300 w-full p-3 rounded-lg" type="text" value={jobForm.companyName} onChange={(e) => setJobForm(prev => ({ ...prev, companyName: e.target.value }))}></input>

                <label className="font-medium">Job Title</label>
                <input className=" border border-gray-300 w-full p-3 rounded-lg" type="text" value={jobForm.jobTitle} onChange={(e) => setJobForm(prev => ({ ...prev, jobTitle: e.target.value }))}></input>

                <label className="font-medium">Location</label>
                <input className="border border-gray-300 w-full p-3 rounded-lg" type="text" value={jobForm.location} onChange={(e) => setJobForm(prev => ({ ...prev, location: e.target.value }))}></input>

                <label className="font-medium">Salary</label>
                <input className="border border-gray-300 w-full p-3 rounded-lg" type="number" value={jobForm.salary} onChange={(e) => setJobForm(prev => ({ ...prev, salary: e.target.value }))}></input>

                <label className="font-medium">Job Description</label>
                <textarea rows={4} className="border border-gray-300 w-full p-3 rounded-lg" value={jobForm.description} onChange={(e) => setJobForm(prev => ({ ...prev, description: e.target.value }))} />

                <label className="font-medium">Application Status</label>
                <select className="border border-gray-300 w-full p-3 rounded-lg" value={jobForm.status} onChange={(e) => setJobForm(prev => ({ ...prev, status: e.target.value }))}>
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Selected</option>
                  <option>Rejected</option>
                </select>
                <div className="flex justify-end gap-3">
                  <button className="bg-green-800 text-white p-3 rounded-lg  cursor-pointer" type="submit">Save Job</button>
                  <button className="bg-gray-300 text-gray-800 p-3 rounded-lg  cursor-pointer" type="button" onClick={() => setFormState(false)}>Cancel</button>
                </div>



              </form>
            )
          }
        </main>
      </div>
    </div>
  );
}

export default App;