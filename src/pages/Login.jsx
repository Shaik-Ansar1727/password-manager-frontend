import { useState } from "react";
import { useNavigate } from "react-router";
import { login } from "../api/auth";
import { useMutation } from "@tanstack/react-query";
const Login = () => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: ({email, password}) => login(email, password),
    onSuccess: (data) => {
      console.log(data);
    },
    onError: (error) => {
      console.log(error);
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(email);
    console.log(password);

    loginMutation.mutate({ email, password });
  };

  const handleSignup = () => {
    navigate("/register");
  };
  return (
    <div>
      welcome to login page
      <form onSubmit={handleSubmit}>
        <label>
          email
          <input
            type="email"
            name="email"
            id="email"
            value={email}
            onChange={(e) => setemail(e.target.value)}
          />
        </label>

        <label>
          password
          <input
            type="password"
            name="password"
            id="password"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
          />
        </label>
        <button type="submit">
          {loginMutation.isPending ? "loading" : "sumbit"}
        </button>
      </form>
      <button onClick={handleSignup}>Sign up</button>
    </div>
  );
};

export default Login;
