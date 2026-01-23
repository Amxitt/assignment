import { AuthProvider, useAuth } from "../context/AuthContext";
import AppBar from "./AppBar";
import Login from "./Login";

function ContextInner(){
    const {username, isLoggedin, login , logout}= useAuth();
   
    return (
        <>
        <AppBar 
        status={isLoggedin? "hello,  " + username: "Please Log in"} 
        onLogout = {logout}
        />

        {!isLoggedin && <Login onLogin = {login}/>}

        </>
    );
}

export default function ContextAuth(){
    return <>
    <AuthProvider>
        <ContextInner/>
    </AuthProvider>
    </>
}