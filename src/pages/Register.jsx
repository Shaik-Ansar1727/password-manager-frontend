import { useState } from "react";
import { useNavigate } from "react-router";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const register = async (email, password, confirmPassword) => {
    const url = "http://localhost:8080/auth/register";
    const payload = {
      email: email,
      password: password,
      confirmPassword: confirmPassword,
    };
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Http error ${response.status}`);
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    register(email, password, confirmPassword);
  };

  const handleLogin = () => {
    navigate("/");
  };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>
          email
          <input
            type="email"
            name="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          password
          <input
            type="password"
            name="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          ></input>
        </label>

        <label>
          Confirm password
          <input
            type="confirmPassword"
            name="confirmPassword"
            id="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          ></input>
        </label>
        <button type="submit">sumbit</button>
      </form>

      <div>
        already have accound
        <button onClick={handleLogin}>login</button>
      </div>
    </>
  );
};

export default Register;
