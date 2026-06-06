// {
//   sbse pehle useAuth function import krenge 
//   usme se loading and handlelogout ko destructure krenge
//   usestate bnayenge username Email,password wali
//   inputs me jaakr on chnage me value set krnege 
//   sumbmit handler me jaa kr handllogout ko call krenege email ,username,password as a varible paass krke

// }

import React, { useState } from 'react'

import{useNavigate,Link} from "react-router-dom"
import {useAuth} from "../hooks/useAuth"



const Register = () =>{
  const navigate = useNavigate()
  const{loading,handleRegister} = useAuth()

  const[username, setUserName]= useState("")
  const[email, setEmail]= useState("")
  const[password, setPassword]= useState("")

  const [active, setActive] = useState(false);
  // const navigate = useNavigate()


  const submitHandler = async(e) => {
    e.preventDefault()
    // handle login logic here
    const success = await handleRegister({username,email,password})
    if(success){
      navigate("/")
    }
  } 
  
    if(loading){
    return <h1>Loading...</h1>
  }
  
  return (
   <main>
      <div className="form-container">
        <h1>Register</h1>
        <form onSubmit={submitHandler}>

           {/* username */}
          <div className="input-group">
            <label htmlFor="email">Username :</label>
            <input type="text" id="username" name="username" required
            onChange={(e)=>setUserName(e.target.value)} />
          </div>

          {/* email */}
          <div className="input-group">
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" name="email" required
            onChange={(e)=>setEmail(e.target.value)} />
          </div>
          {/* password */}
          <div className="input-group">
            <label htmlFor="password">Password:</label>
            <input type="password" id="password" name="password" required 
            onChange={(e)=>setPassword(e.target.value)}/>
          </div>
          {/* submit button */}
          <button
  className={`button primary-button ${active ? "active" : ""}`}
  onClick={() => setActive(!active)}
>
  Register
</button>
        </form>
        <p>Already have an account? <Link to={"/login"}>Login</Link></p>
      </div>
   </main>
  )
}
export default Register
