import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    console.log("Login clicked"); // 🔥 debug log

    try {
      const res = await axios.post(
        "http://localhost:9198/api/auth/login",
        { email, password },
        { withCredentials: true }
      );

      if (res.data.success) {
        console.log("login successful");
        alert("Welcome Back! " + res.data.data.name);
        navigate("/");
      }
    } catch (err) {
      setError(err?.response?.data?.message);
      alert("Login failed");
      console.log(err);
    }
  };

  return (
    <div>
      <h1>Login</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* <form
        onSubmit={(e) => {
          e.preventDefault();   // 🔥 FIXED (MOST IMPORTANT)
          handleLogin();
        }}
      > */}
      <div>

        <input
          type="email"
          value={email}
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
          />

        <br /><br />

        <input
          type="password"
          value={password}
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
          />

        <br /><br />

        <button onClick={()=>handleLogin()} type="submit">Login</button>
          </div>
      {/* </form> */}
    </div>
  );
}

export default Login;