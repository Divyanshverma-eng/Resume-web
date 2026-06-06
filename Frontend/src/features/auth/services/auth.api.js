import axios from "axios"

// this code is use for decrese reuseability
const api =axios.create({
  baseURL : "http://localhost:3000",
  withCredentials:true
})

// register
export async function register({username,email,password}){
 try{
   const response =await api.post("api/auth/register",{username,email,password})

  return response.data
 }catch(err){
  console.log(err)
 }
}

// login
export async function login({email,password}){
 try{
   const response = await api.post("/api/auth/login",{email,password})
  console.log(response.data)
  return response.data
 }catch(err){
  console.log(err)
 }
}


// logout

export async function logout(){
  try{
    const response = await api.get("/api/auth/logout")
    return response.data 
  }catch(err){
    console.log(err)
  }
} 

// Getme

 export async function getMe(){
  try{
    const response = await api.get("/api/auth/get-me")
    return response.data
  }catch(err){
    console.log(err)
  }
 }