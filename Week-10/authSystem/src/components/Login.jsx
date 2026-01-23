import { useRef } from "react";

const Login = ({ onLogin }) => {
  const inputRef = useRef();

  return (
    <div className="loginBox">
      <input ref={inputRef} placeholder="Enter your name" />
      <button onClick={() => onLogin(inputRef.current.value)}>
        Login
      </button>
    </div>
  );
};

export default Login;
