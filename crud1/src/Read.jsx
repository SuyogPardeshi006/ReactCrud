import React,{useState,useEffect} from 'react'
import {useParams,Link} from 'react-router-dom' 

import axios from 'axios'
function Read() {
const { id }=useParams();
    const [user,setUser]=useState({
      name:'',
      age:'',
      gender:''
    })
    useEffect(()=>{
       axios.get(`http://localhost:3000/users/${id}`)
       .then(res=>setUser(res.data))
       .catch(err=>console.log(err))
    }, [id])
    
  return (
    <div>
               <h3 className="text-center pt-3">Read User:</h3>
               <form>
                   <div className="d-grid align-items-center justify-content-center pt-2">
                   <input type="text" name="name" className="form-control text-center" placeholder="Enter the name" value={user.name} readOnly/> <br />
                   <input type="number" name="age"className="form-control text-center" placeholder="Enter the age" value={user.age} readOnly/> <br />
                  
   <input type="text" name="gender" className="text-center form-control" placeholder="Select the Gender" value={user.gender} readOnly/>
                   
                   </div>
                   <div className="d-flex align-items-center justify-content-center pt-3">
<Link to="/" className="btn btn-success rounded-0"> Back</Link>
                   </div>
                  
               </form>
               
           </div>
  )
}

export default Read