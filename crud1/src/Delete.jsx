import React,{useEffect} from 'react'
import axios from 'axios'

import {useParams,Link,useNavigate} from 'react-router-dom'
function Delete() {

const {id}=useParams();
 const navigate=useNavigate();
useEffect(()=>{
  axios.delete(`http://localhost:3000/users/${id}`)
  .then(res=>{
    console.log(res);
navigate("/")
  })
   .catch((err)=>console.log(err));
},[id,navigate])
  return (
    <>
     <div className="text-center">
        <h1 className="text-danger m-3">Deleted Successfully</h1>
       
     </div>
    </>
  )
}

export default Delete