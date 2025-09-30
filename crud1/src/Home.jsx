import React,{useState,useEffect} from 'react'
import axios from 'axios' 
import {Link} from 'react-router-dom'

function Home()
{
    
    const [data,setData]=useState([])
    useEffect(()=>{
       axios.get('http://localhost:3000/users')
       .then(res=>setData(res.data))
       .catch(err=>console.log(err))
    },[])

   
    return(
        <div className="d-flex flex-column align-items-center justify-content-center vh-100 bg-light">
            <h1>List of Users:</h1>
         
            <div className="w-75 rounded-0 bg-white border shadow p-4 table-responsive">
               <div className='d-flex justify-content-start'> 
                <Link to="/create" className="text-decoration-none btn btn-success">Add+</Link>
            </div>
             <table className="table table-striped"> 
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Gender</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((d,i)=>(
                        <tr key={i}>
                            <td>{d.id}</td>
                            <td>{d.name}</td>
                            <td>{d.age}</td>
                            <td>{d.gender}</td>
                             <td className="d-flex gap-2">
                                <Link className="btn btn-info" to={`/read/${d.id}`}>Read</Link>
                                <Link className="btn btn-primary" to={`/update/${d.id}`}>Edit</Link>
                                <Link className="btn btn-danger" to={`/delete/${d.id}`}>Delete</Link>
                             </td>
                        </tr>
                    ))}
                </tbody>
             </table>
            </div>
        </div>
    )
}

export default Home;