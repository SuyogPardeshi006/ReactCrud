import React,{useEffect, useState} from 'react'
import axios from 'axios'
import {Link,useParams,useNavigate} from 'react-router-dom'
function Update() {
  const[user,setUser]=useState({
    name:'',
    age:'',
    gender:''
  });
  const {id}=useParams();
  const navigate=useNavigate();
 useEffect(()=>{
axios.get(`http://localhost:3000/users/${id}`)
.then(res=>{
  console.log(res)
  setUser(res.data)
  
})
.catch(err=>{
  console.log(err)
})

 },[id])

  const handleUpdates=(e) =>{
    e.preventDefault();
    axios.put(`http://localhost:3000/users/${id}`,user)
.then(res=>{
  console.log(res);
 setUser(res.data);
 navigate('/')
})
.catch((err)=>{
  console.log(err)
})
  } 
  
  return (
    <>
   <h3 className="text-center pt-2">Update User Details:</h3>
<form onSubmit={handleUpdates}>
                   <div className="d-grid align-items-center justify-content-center pt-2">
                   <input type="text" name="name" className="form-control text-center" placeholder="Enter the name" value={user.name} onChange={((e)=>setUser({...user,name:e.target.value}))}/> <br />
                   <input type="number" name="age"className="form-control text-center" placeholder="Enter the age" value={user.age} onChange={(e)=>setUser({...user,age:e.target.value})}/> <br />
                  
             <select name="gender" value={user.gender} placeholder="Enter the gender" className="form-control text-center" onChange={(e)=>setUser({...user,gender:e.target.value})}>
                       <option value="">Select Gender</option>
                   <option value="male">Male</option>
                   <option value="female">Female</option>
                   <option value="other">Other</option>
              </select>                   
                   </div>
                   <div className="d-flex align-items-center justify-content-center pt-3 gap-2 rounded-0">
                    <button className="btn btn-primary" > Edit</button>
<Link to="/" className="btn btn-success" > Back</Link>
</div>
</form>

    </>
    
  )
}

export default Update