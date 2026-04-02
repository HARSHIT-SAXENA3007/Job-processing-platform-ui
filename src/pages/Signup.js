import { useState } from "react";
import API from "../services/api";

export default function Signup() {

 const [username, setUsername] = useState("");

 const [email, setEmail] = useState("");

 const [password, setPassword] = useState("");

 const [error, setError] = useState("");

 const [success, setSuccess] = useState("");


 const signup = async () => {

  try {

   setError("");

   setSuccess("");

   await API.post("/api/auth/signup", {

    username,
    email,
    password

   });


   setSuccess("Signup successful! Redirecting to login...");


   setTimeout(() => {

    window.location.href = "/";

   }, 1500);


  } catch (err) {

   setError(err.response?.data?.message || "Signup failed");

  }

 };


 return (

<div style={{

 minHeight: "100vh",

 display: "flex",

 justifyContent: "center",

 alignItems: "center"

}}>

<div style={{

 width: "350px",

 background: "#0f172a",

 padding: "30px",

 borderRadius: "14px",

 boxShadow: "0 0 40px rgba(0,0,0,0.6)"

}}>

<h2>Signup</h2>


<input

 placeholder="Username"

 onChange={e => setUsername(e.target.value)}

/>


<input

 placeholder="Email"

 onChange={e => setEmail(e.target.value)}

/>


<input

 placeholder="Password"

 type="password"

 onChange={e => setPassword(e.target.value)}

/>


<button onClick={signup} style={{ width: "100%" }}>

 Signup

</button>


{error && (

<p style={{

 color: "#ef4444",

 marginTop: "10px"

}}>

 {error}

</p>

)}


{success && (

<p style={{

 color: "#22c55e",

 marginTop: "10px"

}}>

 {success}

</p>

)}


<p style={{ marginTop: "15px" }}>

 Already registered?

 <a href="/" style={{ color: "#22c55e" }}>

  Login

 </a>

</p>


</div>

</div>

);

}