import React, { useEffect } from 'react'
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

export default function UpdateEmployee() {

  const app = process.env.REACT_APP_API_URL;
  //let app = "http://13.232.127.40:8080/Employee_Management_System_HefShine-0.0.1-SNAPSHOT";


     let [firstname, setFirstName] = useState('');
        let [lastname, setLastName] = useState('');
        let [email, setEmail] = useState('');
        let [contactno, setContactNo] = useState('0');
        let [gender, setGender] = useState('');
        let [dob, setDob] = useState('');
        let [adharcardno, setAadharCardNo] = useState('0');
        let [panno, setPanNo] = useState('');
        let [joiningdate, setJoiningDate] = useState('');
        let [dept, setDept] = useState('');
        let [designation, setDesignation] = useState('');
        let [salary, setSalary] = useState(0);
        let [exp, setExp] = useState(0);
        let [reportingmanager, setReportingManager] = useState('');
        let [status, setStatus] = useState('');
        let [address, setAddress] = useState('');
        let [profile, setProfile] = useState(null);
        let handleprofile=(event)=>{
    
            let file=event.target.files[0];
            //console.log("img data"+file.name);
            let fullpath=`./img/${file.name}`;
            //console.log("full path"+fullpath);
            setProfile(fullpath);
            
        }

        let info = useParams();
        let empid = info.eid;
        let navigate = useNavigate();

        useEffect(()=>{
          axios.get(`${app}/findEmployeeById?eid=${empid}`)
          .then((response)=>{

            let data = response.data;
            setFirstName(data.firstname);
            setLastName(data.lastname);
            setEmail(data.email);
            setContactNo(data.contactno);
            setGender(data.gender);
            setDob(data.dob);
            setAadharCardNo(data.adharcardno);
            setPanNo(data.panno);
            setJoiningDate(data.joiningdate);
            setDept(data.dept);
            setDesignation(data.designation);
            setSalary(data.salary);
            setReportingManager(data.reportingmanager);
            setExp(data.exp);
            setAddress(data.address);
            setStatus(data.status);
            setProfile(data.profile);

          })
          .catch((error)=>{

          })
        },[empid])
  

        let UpdateEmp = (e)=>{
          e.preventDefault();
          let newEmp = {firstname,lastname,email,contactno,gender,dob,adharcardno,panno,joiningdate,dept,designation,salary,reportingmanager,exp,address,status,profile};

          axios.put(`${app}/updateEmployeeById?eid=${empid}`,newEmp)
          .then((response)=>{
            if(response.data == "Employee Record Updated Successfully!"){
              alert(response.data)
              navigate(-1);
            }

          })
          .catch((error)=>{
            alert("Error in update operation!!")

          })

        }
      
    
  return (
    <div id='div2'>
        <form  id="form">
        <h1>UPDATE EMPLOYEE</h1>
        <div className="row g-3">

          {/* First Name */}
          <div className="col-md-6">
            <label className="form-label">First Name</label>
            <input type="text" name="firstname" className="form-control" required value={firstname} onChange={(event)=>{setFirstName(event.target.value)}} />
          </div>

          {/* Last Name */}
          <div className="col-md-6">
            <label className="form-label">Last Name</label>
            <input type="text" name="lastname" className="form-control" value={lastname}  onChange={(event)=>{setLastName(event.target.value)}} />
          </div>

          {/* Email */}
          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input type="email" name="email" className="form-control" value={email} required  onChange={(event)=>{setEmail(event.target.value)}} />
          </div>

          {/* Contact No */}
          <div className="col-md-6">
            <label className="form-label">Contact Number</label>
            <input type="tel" name="contactno" className="form-control" value={contactno} required   onChange={(event)=>{setContactNo(event.target.value)}}/>
          </div>

          {/* Gender */}
          <div className="col-md-4">
            <label className="form-label">Gender</label>
            <select name="gender" className="form-select" value={gender} required onChange={(event)=>{setGender(event.target.value)}}>
              <option value="">Choose…</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          {/* DOB */}
          <div className="col-md-4">
            <label className="form-label">Date of Birth</label>
            <input type="date" name="dob" className="form-control" value={dob} required   onChange={(event)=>{setDob(event.target.value)}}/>
          </div>

          {/* Aadhar */}
          <div className="col-md-4">
            <label className="form-label">Aadhar Number</label>
            <input type="number" name="adharcardno" className="form-control" value={adharcardno} onChange={(event)=>{setAadharCardNo(event.target.value)}} />
          </div>

          {/* PAN */}
          <div className="col-md-4">
            <label className="form-label">PAN Number</label>
            <input type="text" name="panno" className="form-control" value={panno}  onChange={(event)=>{setPanNo(event.target.value)}} />
          </div>

          {/* Joining Date */}
          <div className="col-md-4">
            <label className="form-label">Joining Date</label>
            <input type="date" name="joiningdate" className="form-control" value={joiningdate}  onChange={(event)=>{setJoiningDate(event.target.value)}} />
          </div>

          {/* Department */}
          <div className="col-md-4">
            <label className="form-label">Department</label>
            <input type="text" name="dept" className="form-control" value={dept}  onChange={(event)=>{setDept(event.target.value)}}/>
          </div>

          {/* Designation */}
          <div className="col-md-6">
            <label className="form-label">Designation</label>
            <input type="text" name="designation" className="form-control" value={designation}  onChange={(event)=>{setDesignation(event.target.value)}} />
          </div>

          {/* Salary / Package */}
          <div className="col-md-6">
            <label className="form-label">Salary / Annual Package (₹)</label>
            <input type="number" step="0.01" name="salary" className="form-control" placeholder="Enter CTC" value={salary}  onChange={(event)=>{setSalary(event.target.value)}} />
          </div>

          {/* Experience */}
          <div className="col-md-6">
            <label className="form-label">Experience (Years)</label>
            <input type="number" step="0.1" name="exp" className="form-control" value={exp}  onChange={(event)=>{setExp(event.target.value)}}/>
          </div>

          {/* Reporting Manager */}
          <div className="col-md-6">
            <label className="form-label">Reporting Manager</label>
            <input type="text" name="reportingmanager" className="form-control" value={reportingmanager} onChange={(event)=>{setReportingManager(event.target.value)}}/>
          </div>

          {/* Employment Status */}
          <div className="col-md-6">
            <label className="form-label">Status</label>
            <select name="status" className="form-select" value={status} onChange={(event)=>{setStatus(event.target.value)}} >
              <option value="">Choose…</option>
              <option>Active</option>
              <option>Probation</option>
              <option>On Leave</option>
              <option>Resigned</option>
              <option>Terminated</option>
            </select>
          </div>

          {/* Address */}
          <div className="col-12">
            <label className="form-label">Address</label>
            <textarea className="form-control" name="address" rows="3" value={address} onChange={(event)=>{setAddress(event.target.value)}}></textarea >
          </div>

          {/* Profile Upload */}
          <div className="col-md-6">
            <label className="form-label">Profile (Photo / Resume)</label>
            <input type="file" name="profile" className="form-control" accept="image/*,application/pdf"  onChange={(event)=>{handleprofile(event)}}/>
            <img src={profile}></img>
          </div>

        </div>

        <div className="mt-4">
          <button type="submit" className="btn btn-primary" onClick={UpdateEmp} >Update</button>
          <button type="reset" className="btn btn-secondary ms-2 " >Reset</button>
        </div>

      </form>
    </div>
  )
}