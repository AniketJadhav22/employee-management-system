import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Adminnavbar from './Adminnavbar';

export default function 
() {

    const app = process.env.REACT_APP_API_URL;
    //let app = "http://13.232.127.40:8080/Employee_Management_System_HefShine-0.0.1-SNAPSHOT";

    let [leaves,setLeaves] = useState([]);

    let updatestatus = (id,action)=>{
        axios.put(`${app}/updateleavestatus?id=${id}&status=${action}`)
        .then(()=>{

        })
        .catch(()=>{

        })
    }

    useEffect(()=>{

        axios.get(`${app}/displayallleave`)
        .then((res)=>{

            setLeaves(res.data);

        })
        .catch((error)=>{
            alert(error)

        })
    },[])
  return (
    <div>
        <Adminnavbar></Adminnavbar>
        <table className='table table-bordered '>
            <tr>
                <th>LeaveId</th>
                <th>EmpId</th>
                <th>Firstname</th>
                <th>Lastname</th>
                <th>Reason</th>
                <th>Fromdate</th>
                <th>Todate</th>
                <th>Status</th>
                <th>Action</th>
            </tr>
            {
                leaves.map((l)=>
                    
                    <tr>
                        <td>{l.id}</td>
                        <td>{l.eid}</td>
                        <td>{l.firstname}</td>
                        <td>{l.lastname}</td>
                        <td>{l.reason}</td>
                        <td>{l.fromdate}</td>
                        <td>{l.todate}</td>
                        <td>{l.status}</td>
                        <td>
                            <button className='bt btn-success' onClick={()=>{updatestatus(l.id,"Accept")}}>Accept</button>
                            <button className='bt btn-danger' onClick={()=>{updatestatus(l.id,"Reject")}}>Reject</button>
                            
                        </td>
                        
                    </tr>
                )
            }
        </table>
    </div>
  )
}
