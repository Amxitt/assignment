import AuthSystem from './components/AuthSystem';
import './App.css';
import Home from './components/Home';
import AppBar from './components/AppBar';
import Login from './components/Login';
import { useEffect, useState } from 'react';



function App() {

  const [username , setUsername] = useState(); 
  const [isLoggedin, setIsloggedin] = useState(false);

  function onLogin(name){

  setUsername(name);
  setIsloggedin(true);

}
function Logout(){
  setIsloggedin(false);
}
  return <div>
     <AppBar status={isLoggedin? "You are logged in as " + username: "Please log in"}
      Logout = {Logout}/>

    {!isLoggedin && <Login onLogin={onLogin}  />}
  </div>
}

export default App;
