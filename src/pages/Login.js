import { useState } from "react";
import API from "../services/api";

export default function Login() {

 const [email, setEmail] = useState("");

 const [password, setPassword] = useState("");

 const [error, setError] = useState("");


 const login = async () => {

  try {

   setError("");

   const res = await API.post("/api/auth/login", {

    email,
    password

   });

   localStorage.setItem("token", res.data.token);

   window.location.href = "/dashboard";

  } catch (err) {

   setError("Invalid credentials");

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

<h2>Login</h2>


<input

 placeholder="Email"

 onChange={e => setEmail(e.target.value)}

/>


<input

 placeholder="Password"

 type="password"

 onChange={e => setPassword(e.target.value)}

/>


<button onClick={login} style={{ width: "100%" }}>

 Login

</button>


{error && (

<p style={{ color: "#ef4444", marginTop: "10px" }}>

 {error}

</p>

)}


<p style={{ marginTop: "15px" }}>

 New user?

 <a href="/signup" style={{ color: "#22c55e" }}>

  Signup

 </a>

</p>


</div>

</div>

);

}