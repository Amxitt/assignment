import React, { useRef, useState } from 'react'

const Login = ( {onLogin}) => {

  const inputRef =  useRef();

  return (
    <div style={{padding: 20, paddingLeft: 40, paddingRight: 40}}>
        <div className='Login'>
      <input ref= {inputRef} className='input' placeholder='Enter your name'></input>
      
      <button onClick={()=>{
        onLogin(inputRef.current.value)}} style={{width: 200, backgroundColor: "skyblue", cursor: "pointer"}}>Login</button>
    </div>
    </div>

  )
}

export default Login