import axios from "../../api/apiconfig";
import { loaduser, removeuser } from "../reducers/userSlice";


export const asynclogininfouser = (user) => async (dispatch,getState) =>{
  try {
   const user = JSON.parse(localStorage.getItem("user"))
   if(user) dispatch(loaduser(user))
      else console.log("user not logged in")
  } catch (error) {
   console.log(error)
  }
}

export const asynclogoutuser = (user) => async (dispatch,getState) =>{
  try {
   localStorage.removeItem("user")
   dispatch(removeuser());
  } catch (error) {
   console.log(error)
  }
}

export const asyncloginuser = (user) => async (dispatch,getState) =>{
  try {
   const res = await axios.get(`/users?email=${user.email}&password=${user.password}`)
   localStorage.setItem("user",JSON.stringify(res.data[0]))
   dispatch(loaduser(res))
  } catch (error) {
   console.log(error)
  }
}

export const asyncregisteruser = (user) => async (dispatch,getState) => {
 try {
    const res = await axios.post("/users",user)
 } catch (error) {
    console.log(error);
    
 }
}