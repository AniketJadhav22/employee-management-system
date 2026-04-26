import axios from 'axios';
import React from 'react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Adminnavbar from './Adminnavbar';
import './GetEmployee.css';



export default function GetEmployee() {

  const app = process.env.REACT_APP_API_URL;
  //let app = "http://13.232.127.40:8080/Employee_Management_System_HefShine-0.0.1-SNAPSHOT";

   let deleteemp=(eid)=>{
        axios.delete(`${app}/deleteEmployeeById?eid=${eid}`)
        .then((response)=>{
            if(response.data){
                alert('Employee Deleted Successfully');
            }

    }).catch((err)=>{
        alert('Failed to delete employee');
    });
    }

  let [employees, setEmployees] = useState([]);
  let navigate = useNavigate();

  let [searchResult, setSearchResult] = useState([]);
  let [searchfirstname , setSearchfirstname] = useState("");
  let [searchlastname , setSearchlastname] = useState("");
  let [searchdesig , setSearchdesig] = useState("");
  let [searchdept, setSearchdept] = useState("");



  let searchByFirstname= ()=>{
    axios.get(`${app}/findbyfirstname?firstname=${searchfirstname}`)
    .then((response)=>{
      setSearchResult(response.data);
      setSearchfirstname("");

    })
    .catch((error)=>{
     alert("Error in search By firstname operation!!! ")
    })
  }

  let searchByLastname = ()=>{

    axios.get(`${app}/findbylastname?lastname=${searchlastname}`)
    .then((response)=>{
      setSearchResult(response.data);
      setSearchlastname("");

    })
    .catch((error)=>{
     alert("Error in search By lastname operation!!! ")
    })

  }

  let searchByDesig = () =>{

    axios.get(`${app}/findbydesignation?designation=${searchdesig}`)
    .then((response)=>{
      setSearchResult(response.data);
      setSearchdesig("");

    })
    .catch((error)=>{
      alert("Error in search By designation")

    })

  }

  let searchByDept = () =>{
    axios.get(`${app}/findbydept?dept=${searchdept}`)
    .then((response)=>{
      setSearchResult(response.data);
      

    })
    .catch(()=>{

    })
  } 

  useEffect(()=>{
    axios.get(`${app}/findallEmployee`)
    .then((response)=>{

      setEmployees(response.data);
      
    })
    .catch((error)=>{
      console.error(error);
      alert("Unable to show data")

    })
  },[])
  return (
    <div id='getemp'>
      <Adminnavbar></Adminnavbar>
      <div className="container search-section">
  <div className="row">

          <div className='col-3'>
            <input type="text" placeholder='Search by firstname' onChange={(e)=>{setSearchfirstname(e.target.value)}} value={searchfirstname}/>
            <button className='btn btn-warning' onClick={searchByFirstname}>Search</button>
          </div>

          <div className='col-3'>
            <input type="text" placeholder='Search by lastname' onChange={(e)=>{setSearchlastname(e.target.value)}} value={searchlastname}/>
            <button className='btn btn-warning' onClick={searchByLastname}>Search</button>
          </div>

          <div className='col-3'>
            <input type="text" placeholder='Search by designation' onChange={(e)=>{setSearchdesig(e.target.value)}} value={searchdesig}/>
            <button className='btn btn-warning' onClick={searchByDesig}>Search</button>
          </div>

          <div className='col-3'>
            <input type="text" placeholder='Search by department' onChange={(e)=>{setSearchdept(e.target.value)}} value={searchdept}/>
            <button className='btn btn-warning' onClick={searchByDept}>Search</button>
          </div>

        </div>

    
      </div>

      <div className="container mt-4">
  <div className="row g-4">

          {
            (searchResult.length > 0 ? searchResult : employees).map((emp) =>
  <div className="col-md-3" key={emp.eid}>
    <div className="card emp-card">
      <img src={emp.profile} className="card-img-top" alt="profile" />

      <div className="card-body">
        <h5 className="card-title">
          {emp.firstname} {emp.lastname}
        </h5>

        <p className="card-text">
          <strong>Department:</strong> {emp.dept}<br/>
          <strong>Designation:</strong> {emp.designation}<br/>
          <strong>Contact:</strong> {emp.contactno}<br/>
          <strong>Email:</strong> {emp.email}
        </p>

        <p><strong>DOB:</strong> {emp.dob}</p>

        <button
          className="btn btn-success me-2"
          onClick={() => navigate(`/updateEmployee/${emp.eid}`)}
        >
          Update
        </button>

        <button
          className="btn btn-danger"
          onClick={() => deleteemp(emp.eid)}
        >
          Delete
        </button>
      </div>
    </div>
  </div>
)

          }

        </div>
      </div>
        
    </div>
  )
}


