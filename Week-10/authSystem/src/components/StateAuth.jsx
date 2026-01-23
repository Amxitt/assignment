import { useState } from "react";

import AppBar from "./AppBar";
import Login from "./Login";

function StateAuth(){
  const [username , setUsername] = useState(""); 
  const [isLoggedin, setIsloggedin] = useState(false);

function handleLogin(name){
    if(name == "") return;
    
    setUsername(name);
    setIsloggedin(true);
}

function handleLogout(){
    setUsername("");
    setIsloggedin(false);
}

  return <div>
     <AppBar status={isLoggedin? "Hello, " + username: "Please log in"}
      onLogout = {handleLogout}/>
    
    {!isLoggedin && <Login onLogin={handleLogin}  />}
  </div>
}

export default StateAuth