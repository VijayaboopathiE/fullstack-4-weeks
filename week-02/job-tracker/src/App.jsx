import { useState, useEffect } from "react";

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

  const [jobs, setJobs] = useState(()=>{
    const savedJobs=localStorage.getItem("jobs");
     return savedJobs ? JSON.parse(savedJobs) : [];
  });
  useEffect(()=>{
  localStorage.setItem("jobs",JSON.stringify(jobs));
  
},[jobs]);



  const [selectedJob, setSelectedJob] = useState(null);
  const [searchText, setSearchText] = useState("");
  const filteredJobs = jobs.filter(job =>
    job.companyName.toLowerCase().includes(searchText.toLowerCase())
  );
  const [darkMode, setDarkMode] = useState(()=>{
    const savedThemes=localStorage.getItem("darkMode");
    return savedThemes?JSON.parse(savedThemes):false;
  });
  useEffect(()=>{
    localStorage.setItem("darkMode",JSON.stringify(darkMode));
  },[darkMode]);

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
    alert("Job Saved");
    console.log(jobs);

  }
  return (
    <div className={`min-h-screen flex flex-col ${darkMode?"bg-gray-900 text-white":"bg-gray-100 text-gray-900"}`}>

      <nav className={`flex justify-between items-center p-4 ${darkMode?"bg-gray-800 text-white":"bg-gray-300 text-gray-900"}`}>

        <h1 className="text-3xl font-bold text-blue-600" onClick={() => { setActivePage(""); setFormState(false); }}>
          Job Tracker
        </h1>
        <input value={searchText} className={`w-63 p-3 border rounded-lg ${darkMode ? "bg-gray-700 text-white border-gray-600 placeholder:text-gray-400" : "bg-white text-gray-900 border-gray-300 placeholder:text-gray-500"}`} placeholder="Search jobs..." onChange={(e) => { setSearchText(e.target.value)}} 
        onClick={()=>
        {setActivePage("Job List"); 
        setFormState(false); 
        setSelectedJob(null);}}></input>


       <button type="button"onClick={()=>setDarkMode(!darkMode)}>{darkMode?"☀️":"🌙"}</button>
       
        <button className="bg-green-600 text-white p-4 rounded-lg" onClick={() => setFormState(true)}>
          Add Job
        </button>
      </nav>
      <div className="flex flex-1">

        <aside className={`${collapsed ? "w-16" : "w-60"} ${darkMode?"bg-gray-800 ":"bg-blue-900 "} text-white p-4`}>
          <button
            className={`${darkMode?"hover:bg-gray-700":"hover:bg-blue-700"} text-2xl cursor-pointer mb-4`}
            onClick={toggleSidebar}>
            ☰
          </button>
          <button className={`${darkMode?"hover:bg-gray-700":"hover:bg-blue-700"} w-full text-left p-2 rounded-lg cursor-pointer`}
            onClick={() => { setActivePage("Tracking"); setFormState(false); }}>
            {collapsed ? "T" : "Tracking"}</button>

          <button className={`${darkMode?"hover:bg-gray-700":"hover:bg-blue-700"} w-full text-left p-2 rounded-lg cursor-pointer`}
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

                <div className={`${darkMode ? "bg-gray-800 text-gray-100":"bg-gray-200 text-gray-900"} p-6 rounded-xl shadow-sm text-center space-y-2`}>
                  <p className="text-base font-medium">Total Jobs: </p>
                  <p className="text-3xl font-bold">{jobs.length}</p>
                </div>

                <div className={`${darkMode ? "bg-blue-900 text-blue-200":"bg-blue-200 text-blue-900"} p-6 rounded-xl shadow-sm text-center space-y-2`}>
                  <p className="text-base font-medium">Applied: </p>
                  <p className="text-3xl font-bold">{jobs.filter(job => job.status === "Applied").length}</p>
                </div>

                <div className={`${darkMode ? "bg-yellow-900 text-yellow-200":"bg-yellow-200 text-yellow-900"} p-6 rounded-xl shadow-sm text-center space-y-2`}>
                  <p className="text-base font-medium">Interview: </p>
                  <p className="text-3xl font-bold">{jobs.filter(job => job.status === "Interview").length}</p>
                </div>

                <div className={`${darkMode ? "bg-green-900 text-green-200":"bg-green-200 text-green-900"} p-6 rounded-xl shadow-sm text-center space-y-2`}>
                  <p className="text-base font-medium">Selected: </p>
                  <p className="text-3xl font-bold">{jobs.filter(job => job.status === "Selected").length}</p>
                </div>

                <div className={`${darkMode ? "bg-red-900 text-red-200":"bg-red-200 text-red-900"} p-6 rounded-xl shadow-sm text-center space-y-2 col-span-2 justify-self-center w-1/2 `}>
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
                filteredJobs.map((job, index) => (
                  <div key={index} className={`${darkMode?"bg-gray-800 border-gray-700":"bg-white border-gray-200"} max-w-[400px] p-5 rounded-xl border space-y-4 mb-4 shadow-sm`}>
                    <h2 className={`${darkMode?"text-blue-300":"text-blue-900"} text-xl font-bold`}>{job.companyName}</h2>
                    <p className={`${darkMode?"text-gray-100":"text-gray-900"} text-base font-medium`}>{job.jobTitle}</p>
                    <p className={`${darkMode?"text-gray-400":"text-gray-500"} text-sm`}>{job.location}</p>
                    <p className={`${darkMode?"text-green-400":"text-green-600"} text-lg font-bold`}>₹ {job.salary}</p>
                    <p className={`${darkMode?"bg-blue-900 text-blue-200":"bg-blue-100 text-blue-800"} text-sm  px-2.5 py-0.5 rounded-md inline-block`}>{job.status}</p>
                    <button className="bg-blue-600 text-white p-2 rounded-lg cursor-pointer hover:bg-blue-700" onClick={() => setSelectedJob(job)}>View Details</button>
                  </div>
                ))
              }
            </>
          }
          {activePage === "Job List" && !formState && selectedJob && (
            <div className={`${darkMode?"bg-gray-800 border-gray-700":"bg-white border-gray-200"} max-w-[700px] p-6 rounded-xl shadow-sm border space-y-4`}>
              <h2 className={`${darkMode?"text-blue-300":"text-blue-900"} text-2xl font-bold`}>{selectedJob.companyName}</h2>
              <p className={`${darkMode?"text-gray-100":"text-gray-900"} text-lg font-medium `}>{selectedJob.jobTitle}</p>
              <h3 className={`${darkMode?"text-gray-100":"text-gray-900"} text-lg font-bold  mb-2`}>Job Description</h3>
              <p className={`${darkMode?"text-gray-300":"text-gray-700"} text-base leading-relaxed whitespace-pre-wrap`}>{selectedJob.description}</p>
              <button className={`${darkMode?"bg-blue-800":"bg-gray-800"} text-white p-3 rounded-xl`} onClick={() => setSelectedJob(null)}>Back to Job List</button>
            </div>
          )}
          {
            formState && (
              <form className={`${darkMode?"bg-gray-800 text-white":"bg-white text-gray-900"} flex flex-col  max-w-[600px] p-6 rounded-xl shadow-sm gap-4 `} onSubmit={handleSubmit}>
                <h2 className="text-2xl font-bold">Add New Job</h2>

                <label className="font-medium">Company Name</label>
                <input className={`${darkMode?"bg-gray-700 text-white border-gray-600 ":"bg-white text-gray-900 border-gray-300"} border w-full p-3 rounded-lg`} type="text" value={jobForm.companyName} onChange={(e) => setJobForm(prev => ({ ...prev, companyName: e.target.value }))}></input>

                <label className="font-medium">Job Title</label>
                <input className={`${darkMode?"bg-gray-700 text-white border-gray-600 ":"bg-white text-gray-900 border-gray-300"} border w-full p-3 rounded-lg`} type="text" value={jobForm.jobTitle} onChange={(e) => setJobForm(prev => ({ ...prev, jobTitle: e.target.value }))}></input>

                <label className="font-medium">Location</label>
                <input className={`${darkMode?"bg-gray-700 text-white border-gray-600 ":"bg-white text-gray-900 border-gray-300"} border w-full p-3 rounded-lg`} type="text" value={jobForm.location} onChange={(e) => setJobForm(prev => ({ ...prev, location: e.target.value }))}></input>

                <label className="font-medium">Salary</label>
                <input className={`${darkMode?"bg-gray-700 text-white border-gray-600 ":"bg-white text-gray-900 border-gray-300"} border w-full p-3 rounded-lg`} type="number" value={jobForm.salary} onChange={(e) => setJobForm(prev => ({ ...prev, salary: e.target.value }))}></input>

                <label className="font-medium">Job Description</label>
                <textarea rows={4} className={`${darkMode?"bg-gray-700 text-white border-gray-600 ":"bg-white text-gray-900 border-gray-300"} border w-full p-3 rounded-lg`} value={jobForm.description} onChange={(e) => setJobForm(prev => ({ ...prev, description: e.target.value }))} />

                <label className="font-medium">Application Status</label>
                <select className={`${darkMode?"bg-gray-700 text-white border-gray-600 ":"bg-white text-gray-900 border-gray-300"} border w-full p-3 rounded-lg`} value={jobForm.status} onChange={(e) => setJobForm(prev => ({ ...prev, status: e.target.value }))}>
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