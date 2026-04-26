import axios from 'axios';
import React, { useEffect, useState } from 'react'
import EmpNavBar from './EmpNavBar';

export default function LeaveApplication() {

    const app = process.env.REACT_APP_API_URL;
    //let app = "http://13.232.127.40:8080/Employee_Management_System_HefShine-0.0.1-SNAPSHOT";

    let [eid,setEid] = useState(0);
    let [firstname,setFirstName] = useState("");
    let [lastname, setLastName] = useState("");
    let [reason, setReason] = useState("");
    let [fromdate, setFromdate] = useState("");
    let [todate, setTodate] = useState("");
    
    useEffect(()=>{

       let user = JSON.parse(localStorage.getItem("userinfo"));
       setEid(user.eid);
       setFirstName(user.firstname);
       setLastName(user.lastname);

    },[eid])

    let applyforleave = (e)=>{
        e.preventDefault();

        let leavedata = {eid,firstname,lastname,reason,fromdate,todate}
        axios.post(`${app}/applyforleave`,leavedata)
        .then((response)=>{
            alert("Leave Applied successfully!! ")
        })
        .catch(()=>{

            alert("Something is wrong!!");

        })

    }
  return (
    <div>
        <EmpNavBar></EmpNavBar>

      <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-6">

            <div class="card shadow">
                <div class="card-header bg-primary text-white text-center">
                    <h4>Leave Application Form</h4>
                </div>

                <div class="card-body">
                    <form action="/saveLeave" method="post" onSubmit={applyforleave}>

                        {/* <!-- Employee ID --> */}
                        <div class="mb-3">
                            <label class="form-label">Employee ID</label>
                            <input type="number" name="eid" class="form-control" required value={eid} ></input>
                        </div>

                        {/* <!-- First Name --> */}
                        <div class="mb-3">
                            <label class="form-label">First Name</label>
                            <input type="text" name="firstname" class="form-control" required value={firstname}></input>
                        </div>

                        {/* <!-- Last Name --> */}
                        <div class="mb-3">
                            <label class="form-label">Last Name</label>
                            <input type="text" name="lastname" class="form-control" required value={lastname}></input>
                        </div>

                        {/* <!-- Reason --> */}
                        <div class="mb-3">
                            <label class="form-label">Reason for Leave</label>
                            <textarea name="reason" class="form-control" rows="3" required onChange={(e)=>{setReason(e.target.value)}}></textarea>
                        </div>

                        {/* <!-- From Date --> */}
                        <div class="mb-3">
                            <label class="form-label">From Date</label>
                            <input type="date" name="fromdate" class="form-control" required onChange={(e)=>{setFromdate(e.target.value)}}></input>
                        </div>

                        {/* <!-- To Date --> */}
                        <div class="mb-3">
                            <label class="form-label">To Date</label>
                            <input type="date" name="todate" class="form-control" required onChange={(e)=>{setTodate(e.target.value)}}></input>
                        </div>

                        {/* <!-- Status --> */}
                        

                        {/* <!-- Submit Button --> */}
                        <div class="d-grid">
                            <button type="submit" class="btn btn-success">
                                Apply Leave
                            </button>
                        </div>

                    </form>
                </div>
            </div>

        </div>
    </div>
</div>
    </div>

  )
}
