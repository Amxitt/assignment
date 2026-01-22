import React, { useState } from 'react'

const AppBar = ({status}, {Logout}) => {
  return (
    <div className = "appbar">
      <div>{status}</div>
      <div style={{display: "flex", gap: 12}}>
        <button onClick={Logout} style={{width: 100, backgroundColor: "#E5E7EB", color: "#111827"}}>Log out</button>
        <button style={{width: 100, backgroundColor: "#2563EB", color: "FFFFFF"}}>Dashboard info</button>
      </div>
    </div>
  )
}

export default AppBar