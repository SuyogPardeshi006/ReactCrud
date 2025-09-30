import React,{useState} from 'react'
import {Link,useNavigate} from 'react-router-dom'
import axios from 'axios'
function Create(){

    const navigate=useNavigate();
    const [values,setValues]=useState({
        name:'',
        age:'',
        gender:''
    });
    const handleSubmit=(event)=>{
        event.preventDefault();
        axios.post('http://localhost:3000/users',values)
       .then(res=>{

        console.log(res)
        navigate('/')
       })
       .catch(err=>console.log(err))
    }

    return(
        <div>
            <h3 className="text-center pt-3">Add User:</h3>
            <form onSubmit={handleSubmit}>
                <div className="d-grid align-items-center justify-content-center pt-2">
                <input type="text" name="name" className="form-control" placeholder="Enter the name" onChange={e=>setValues({...values,name:e.target.value})} required/> <br />
                <input type="number" name="age"className="form-control" placeholder="Enter the age" onChange={e=>setValues({...values,age:e.target.value})} required/> <br />
               <select id="myDropdown" name="gender" className="text-secondary form-control" onChange={e=>setValues({...values,gender:e.target.value})} required>
                   <option value="">Select Gender</option>
                   <option value="male">Male</option>
                   <option value="female">Female</option>
                   <option value="other">Other</option>
</select>
                </div>
                <div className="d-flex  align-items-center justify-content-center pt-3 gap-2">
                    <button type="submit" className="btn btn-primary">Submit</button>
                    <Link to="/" className="btn btn-success">Back</Link>
                </div>
            </form>
            
        </div>
    )
}
export default Create; 