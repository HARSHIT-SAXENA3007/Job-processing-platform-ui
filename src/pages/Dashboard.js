import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {

 const [filter, setFilter] = useState("ALL");

 const [text, setText] = useState("");

 const [jobs, setJobs] = useState([]);

 const [search, setSearch] = useState("");

 const [jobType, setJobType] = useState("TEXT_SUMMARY");

 const [selectedJob, setSelectedJob] = useState(null);

 const [profile, setProfile] = useState(null);

 const loadProfile = async () => {

 const res = await API.get("/api/user/me");

 setProfile(res.data);

};


 const loadJobs = async () => {

  const res = await API.get("/api/jobs");

  setJobs(res.data);

 };


 const createJob = async () => {

  await API.post("/api/jobs", {

   type: jobType,

   payload: {

    text

   }

  });

  setText("");

  loadJobs();

 };


 const logout = () => {

  localStorage.removeItem("token");

  window.location.href = "/";

 };


 useEffect(() => {

 loadJobs();

 loadProfile();

 const interval = setInterval(loadJobs, 4000);

 return () => clearInterval(interval);

}, []);


 const filteredJobs = jobs.filter(job => {

  const matchesStatus =
   filter === "ALL" || job.status === filter;

  const matchesSearch =
   (job.payload?.text || "")
   .toLowerCase()
   .includes(search.toLowerCase());

  return matchesStatus && matchesSearch;

 });


 return (

<div style={{

 minHeight: "100vh",

 display: "flex",

 justifyContent: "center",

 alignItems: "center"

}}>

<div style={{

 width: "600px",

 background: "#0f172a",

 padding: "30px",

 borderRadius: "14px",

 boxShadow: "0 0 40px rgba(0,0,0,0.6)"

}}>


<div style={{

 display: "flex",

 justifyContent: "space-between",

 alignItems: "center"

}}>

<h2>Job Platform</h2>

<button onClick={logout}>
 Logout
</button>

</div>


<hr />

{profile && (

<div style={{

 background: "#020617",

 padding: "15px",

 borderRadius: "10px",

 border: "1px solid #1e293b",

 marginBottom: "20px"

}}>

<h3>Profile</h3>

<div>

<b>Username:</b> {profile.username}

</div>

<div>

<b>Email:</b> {profile.email}

</div>

<div>

<b>Total Jobs:</b> {profile.jobCount}

</div>

</div>

)}

<h3>Create Job</h3>


<select

 value={jobType}

 onChange={e => setJobType(e.target.value)}

 style={{

  padding: "12px",

  borderRadius: "8px",

  marginBottom: "10px",

  width: "100%"

 }}

>

 <option value="TEXT_SUMMARY">
  Text Summary
 </option>

 <option value="DATA_PROCESS">
  Data Processing
 </option>

 <option value="ML_INFERENCE">
  ML Inference
 </option>

 <option value="REPORT_GENERATION">
  Report Generation
 </option>

</select>


<div style={{

 display: "flex",

 gap: "10px"

}}>

<input
 placeholder="Enter job text..."
 value={text}
 onChange={e => setText(e.target.value)}
 style={{
  flex: 1,
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #1e293b",
  background: "#020617",
  color: "white"
 }}
/>


<button
 onClick={createJob}
 disabled={!text.trim()}
>
 Submit
</button>

</div>


<hr />


<input

 placeholder="Search jobs..."

 value={search}

 onChange={e => setSearch(e.target.value)}

 style={{ marginBottom: "15px" }}

/>


<div style={{

 display: "flex",

 gap: "10px",

 marginBottom: "20px"

}}>

<button onClick={() => setFilter("ALL")}>All</button>

<button onClick={() => setFilter("PENDING")}>Pending</button>

<button onClick={() => setFilter("RUNNING")}>Running</button>

<button onClick={() => setFilter("COMPLETED")}>Completed</button>

</div>


{filteredJobs.map(job => (

<div
 key={job._id}

 onClick={() => setSelectedJob(job)}

 style={{

  cursor: "pointer",

  background: "#020617",

  padding: "15px",

  marginBottom: "10px",

  borderRadius: "10px",

  border: "1px solid #1e293b"

 }}
>

<b>{job.payload.text}</b>


<br />


<div style={{ color: "#94a3b8" }}>

 Type: {job.type}

</div>


Status:

<span style={{

 marginLeft: "6px",

 fontWeight: "bold",

 color:

 job.status === "COMPLETED"

 ? "#22c55e"

 : job.status === "RUNNING"

 ? "#facc15"

 : job.status === "FAILED"

 ? "#ef4444"

 : "#94a3b8"

}}>

 {job.status === "RUNNING" || job.status === "PENDING" ? (
 <>
  {job.status}
  <span className="spinner"></span>
 </>
) : (
 job.status
)}

</span>


<br />


<small style={{ color: "#94a3b8" }}>

 {new Date(job.createdAt).toLocaleString()}

</small>


<br />


<div style={{ marginTop: "5px" }}>

 Result: {job.result}

</div>


</div>

))}

{selectedJob && (

<div style={{

 position: "fixed",

 top: 0,

 left: 0,

 width: "100vw",

 height: "100vh",

 background: "rgba(0,0,0,0.7)",

 display: "flex",

 justifyContent: "center",

 alignItems: "center"

}}>

<div style={{

 width: "400px",

 background: "#020617",

 padding: "25px",

 borderRadius: "12px",

 border: "1px solid #1e293b"

}}>

<h3>Job Details</h3>


<p>

<b>Text:</b> {selectedJob.payload.text}

</p>


<p>

<b>Type:</b> {selectedJob.type}

</p>


<p>

<b>Status:</b> {selectedJob.status}

</p>


<p>

<b>Result:</b> {selectedJob.result}

</p>


<p>

<b>Created:</b>

 {new Date(selectedJob.createdAt).toLocaleString()}

</p>


<p>

<b>ID:</b> {selectedJob._id}

</p>


<button

 onClick={() => setSelectedJob(null)}

 style={{ width: "100%", marginTop: "10px" }}

>

 Close

</button>


</div>

</div>

)}

</div>

</div>

);

}