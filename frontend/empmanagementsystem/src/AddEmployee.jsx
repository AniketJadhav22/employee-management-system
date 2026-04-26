import axios from 'axios';
import React, { useState } from 'react'
import Adminnavbar from './Adminnavbar';
import './AddEmployee.css';



export default function AddEmployee() {


  const app = process.env.REACT_APP_API_URL;
  //let app = "http://13.232.127.40:8080/Employee_Management_System_HefShine-0.0.1-SNAPSHOT";


    let [firstname, setFirstname] = useState("");
    let [lastname, setLastname] = useState("");
    let [email, setEmail] = useState("");
    let [contactno, setContactno] = useState(0);
    let [gender, setGender] = useState("");
    let [dob, setDob] = useState("");
    let [adharcardno, setAdharcardno] = useState(0);
    let [panno, setPanno] = useState("");
    let [joiningdate, setJoiningdate] = useState("");
    let [dept, setDept] = useState("");
    let [designation, setDesignation] = useState("");
    let [salary, setSalary] = useState(0);
    let [reportingmanager, setReportingmanager] = useState("");
    let [exp, setExp] = useState(0);
    let [address, setAddress] = useState("");
    let [status, setStatus] = useState("");
    let [profile, setProfile] = useState("");

    let handleProfile = (event)=>{

      let file = event.target.files[0];
      //console.log("img data" + file.name);
      let fullpath = `./img/${file.name}`;
      setProfile(fullpath);
      console.log(fullpath)

    }

    let addEmployee = (e)=>{

      e.preventDefault();
      let employee = {firstname,lastname,email,contactno,gender,dob,adharcardno,panno,joiningdate,dept,designation,salary,reportingmanager,exp,address,status,profile};

      axios.post(`${app}/addEmployee`,employee)
      .then((responce)=>{
        alert(responce.data)
      })
      .catch((error)=>{

        alert("error......")

      })
    }

//       let validation = ()=>{
        
//         if(
//          firstname == "" ,lastname == "" ,email == "" ,contactno == 0 ,gender == "" ,dob == "" ,adharcardno == 0 ,panno == "" ,joiningdate == "",dept == "" ,designation == "" ,salary == 0 ,reportingmanager == "" ,exp == "" ,address == "" ,status == "" ,profile == "") 
//         {
//         alert("Please Fill All rquired Field!");
//         return false;
//         }
//         else if(!/^[A-Za-z\s]{2,20}$/.test(firstname)){
//           alert("Plz enter 2-20 alphabets in Firstname!!");
//           return false;
//         }
//         else if(!/^[A-Za-z\s]{2,20}$/.test(lastname)){
//           alert("Plz enter 2-20 alphabets in Lastname!!");
//           return false;
//         }
//         else if (aadharno.length != 12) {
//         alert("Aadhar number must be 12 digits");
//         return false;
// }

 
//     }

let validation=(()=>
    {
      
      if(firstname===""||lastname===""||email===""||contactno===""||gender===""||adharcardno===""||dob===""||panno===""||joiningdate===""||designation===""||
        salary===""||exp===""||reportingmanager===""||status===""||address===""||profile==="" ||dept=="")
        {
          alert("all fieds are required");
          return false;
        }
        else if(firstname.length<3)
        {
          alert("first name must be 3 letters")
          return false;
        }
        else if(lastname.length<3)
        {
          alert("lastname must contain 3 letters")
          return false;
        }
        else if(isNaN(contactno)||contactno.length!==10)
        {
          alert("contact numnber must be contain only numbers")
          return false;
        }
        else if(gender=="")
        {
          alert("please select gender")
          return false;

        }
        else if (!adharcardno || isNaN(adharcardno) || adharcardno.length !== 12) {
      alert("Aadhar must be 12 digits");
      return false ;
        }
        else if(panno.length!==10)  
          {
            alert("Invalid pan number")
            return false;
          }    
        if (!joiningdate || joiningdate <= dob) {
  alert("Joining date must be after DOB");
  return false;
}

else if(designation=="")
{
  alert("Must requried designation")
  return false;
}
else if(isNaN(salary))
{
  alert("salary must conation only numbers")
  return false;
}
else if(isNaN(exp))
{
  alert("exp must be is only numbers")
  return false;
}
else if(reportingmanager=="")
{
  alert("Field is requrird")
  return false;
}
else if(!email.includes("@"))
{
  alert("email must contain @")
  return false;
}
else if(!email.includes("."))
{
alert("email must contain .")
return false;
}
else if(status=="")
{
  alert("status is required")
  return false;
}
else if(address.length<5)
{
  alert("Enter valid addresss")
  return false;
}
else if(profile=="")
{
  alert("Add profile picture")
  return false;
}
else if(dept=="")
{
  alert("Dept is requrired")
  return false;
}
return true;
})

let valid = (event) =>{
  event.preventDefault();
  if(!validation()){
    alert("Form submitted successfully!!!")
  }
}


  return (

    
    // <div id='div1' >
      
      <div style={{"backgroundColor":"linear-gradient(135deg, #1d2671, #c33764)"}}>
        <Adminnavbar></Adminnavbar>
        <form onSubmit={addEmployee} className="add-emp-form">
          
          <h1 className="page-title">Add Employee</h1>


        <div className="row g-3">

          {/* First Name */}
          <div className="col-md-6">
            <label className="form-label">First Name</label>
            <input type="text" name="firstname" className="form-control" required onChange={(event)=>{setFirstname(event.target.value)}}/>
          </div>

          {/* Last Name */}
          <div className="col-md-6">
            <label className="form-label">Last Name</label>
            <input type="text" name="lastname" className="form-control" onChange={(event)=>{setLastname(event.target.value)}}/>
          </div>

          {/* Email */}
          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input type="email" name="email" className="form-control" required onChange={(event)=>{setEmail(event.target.value)}}/>
          </div>

          {/* Contact No */}
          <div className="col-md-6">
            <label className="form-label">Contact Number</label>
            <input type="tel" name="contactno" className="form-control" required onChange={(event)=>{setContactno(event.target.value)}}/>
          </div>

          {/* Gender */}
          <div className="col-md-4">
            <label className="form-label">Gender</label>
            <select name="gender" className="form-select" required onChange={(event)=>{setGender(event.target.value)}}>
              <option value="">Choose…</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          {/* DOB */}
          <div className="col-md-4">
            <label className="form-label">Date of Birth</label>
            <input type="date" name="dob" className="form-control" required onChange={(event)=>{setDob(event.target.value)}}/>
          </div>

          {/* Aadhar */}
          <div className="col-md-4">
            <label className="form-label">Aadhar Number</label>
            <input type="number" name="aadharno" className="form-control" onChange={(event)=>{setAdharcardno(event.target.value)}}/>
          </div>

          {/* PAN */}
          <div className="col-md-4">
            <label className="form-label">PAN Number</label>
            <input type="text" name="panno" className="form-control" onChange={(event)=>{setPanno(event.target.value)}}/>
          </div>

          {/* Joining Date */}
          <div className="col-md-4">
            <label className="form-label">Joining Date</label>
            <input type="date" name="joiningdate" className="form-control" onChange={(event)=>{setJoiningdate(event.target.value)}} />
          </div>

          {/* Department */}
          <div className="col-md-4">
            <label className="form-label">Department</label>
            <input type="text" name="dept" className="form-control" onChange={(event)=>{setDept(event.target.value)}} />
          </div>

          {/* Designation */}
          <div className="col-md-6">
            <label className="form-label">Designation</label>
            <input type="text" name="designation" className="form-control" onChange={(event)=>{setDesignation(event.target.value)}} />
          </div>

          {/* Salary / Package */}
          <div className="col-md-6">
            <label className="form-label">Salary / Annual Package (₹)</label>
            <input type="number" step="0.01" name="salary" className="form-control" placeholder="Enter CTC" onChange={(event)=>{setSalary(event.target.value)}}/>
          </div>

          {/* Experience */}
          <div className="col-md-6">
            <label className="form-label">Experience (Years)</label>
            <input type="number" step="0.1" name="exp" className="form-control" onChange={(event)=>{setExp(event.target.value)}}/>
          </div>

          {/* Reporting Manager */}
          <div className="col-md-6">
            <label className="form-label">Reporting Manager</label>
            <input type="text" name="reportingmanager" className="form-control" onChange={(event)=>{setReportingmanager(event.target.value)}}/>
          </div>

          {/* Employment Status */}
          <div className="col-md-6">
            <label className="form-label">Status</label>
            <select name="status" className="form-select" onChange={(event)=>{setStatus(event.target.value)}}>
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
            <textarea className="form-control" name="address" rows="3" onChange={(event)=>{setAddress(event.target.value)}}></textarea >
          </div>

          {/* Profile Upload */}
          <div className="col-md-6">
            <label className="form-label">Profile (Photo / Resume)</label>
            <input type="file" name="profile" className="form-control" accept="image/*,application/pdf" onChange={(event)=>{handleProfile(event)}}/>
          </div>

        </div>

        <div className="mt-4">
          <button type="submit" className="btn btn-primary">Submit</button>
          <button type="reset" className="btn btn-secondary ms-2">Reset</button>
        </div>

        <div className="col-md-6">
          <label className="form-label">Preview of Profile</label>
          <img src={profile} alt="Profile Preview" className="profile-preview" />


        </div>

      </form>
        
    </div>
    // </div>
  )
}
