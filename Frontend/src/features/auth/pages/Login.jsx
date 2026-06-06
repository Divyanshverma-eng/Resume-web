import React from 'react'
import "../auth.form.scss"
import { useState } from 'react'
import {  useNavigate,Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
  const {loading,handleLogin}= useAuth()

  const navigate = useNavigate();

  const [email,setEmail] =useState("")
  const [password,setPassword] = useState("")
  const [active, setActive] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault()

   const success = await handleLogin({email,password})
    // handle login logic 
    if(success){
       navigate("/")
    }
   
  } 

  // if(loading){
  //   return <h1>Loading...</h1>
  // }
  return (
   <main>
      <div className="form-container">
        <h1>Login</h1>
        <form onSubmit={submitHandler}>

          {/* email */}
          <div className="input-group">
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" name="email" required 
            onChange={(e)=>{setEmail(e.target.value)}} />
          </div>
          {/* password */}
          <div className="input-group">
            <label htmlFor="password">Password:</label>
            <input type="password" id="password" name="password" required
            onChange={(e)=>{setPassword(e.target.value)}} />
          </div>
          {/* submit button */}
          <button
  className={`button primary-button ${active ? "active" : ""}`}
  onClick={() => setActive(!active)}
>
  Login
</button>
        </form>

        <p>Don't have an account? <Link to={"/register"}>New account</Link></p>
      </div>
   </main>
  )
}

export default Login
