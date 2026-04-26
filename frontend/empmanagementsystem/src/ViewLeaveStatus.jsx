import React, { useEffect, useState } from 'react'
import axios from 'axios';
import './ViewLeaveStatus.css';
import EmpNavBar from './EmpNavBar';


export default function ViewLeaveStatus() {

  const app = process.env.REACT_APP_API_URL;
  //let app = "http://13.232.127.40:8080/Employee_Management_System_HefShine-0.0.1-SNAPSHOT";


    let [leavedetails,setLeavedetails] = useState([]);
    let [showModal,setShowModal] = useState(false);

    let [reason,setReason] = useState("");
    let [fromdate,setFromdate] = useState("");
    let [todate, setTodate] = useState("");

    let [id,setId]= useState(0);



    let eid;
    useEffect (()=>{

        show();
       
    },[])

    let show = ()=>{
         let user = JSON.parse(localStorage.getItem("userinfo"));
        eid = user.eid;

        axios.get(`${app}/findbyemployeeid?eid=${eid}`)
        .then((response)=>{
            let data = response.data;
            setLeavedetails(data);

        })
        .catch(()=>{

            alert("Error in data retrive operation!!")

        })

    }
//     let deleteleave = (id) => {

//         if (!window.confirm("Are you sure you want to delete this leave?")) {
//         return;
//         }

//        axios.delete(`${app}/cancelleave?id=${id}`)
//        .then((response) => {
//         alert(response.data); // backend message

//     //   // update UI immediately
//       setLeavedetails(leavedetails.filter(l => l.id !== id));
//     })
//     .catch((error) => {
//       console.error(error);
//       alert("Failed to delete leave!");
//     });
// };

let deleteleave = (id) =>{
  axios.delete(`${app}/cancelleave?id=${id}`)
  .then(()=>{

    setLeavedetails(leavedetails.filter((leave)=>
    leave.id !==id
    ))

  })
  .catch((error) => {
      console.error(error);
      alert("Failed to delete leave!");
    });

}



let updateleave = (leave)=>{

    setShowModal(true);
    setId(leave.id);
    setReason(leave.reason);
    setFromdate(leave.fromdate);
    setTodate(leave.todate);

    
}

let updateleavedetail = (e)=>{
  e.preventDefault();

    let updateleavedata = {reason,fromdate,todate};

    axios.put(`${app}/updateleave?id=${id}`,updateleavedata)
    .then(()=>{

        alert("Leave applied Successfully!");
        setShowModal(false);
        show();

    })
    .catch((error)=>{

        alert(error);

    })

}

  return (
    <div>
        <EmpNavBar></EmpNavBar>
        <h1 >Leave Status</h1><br /><br />
        <table id='viewleavetable' className='table table-bordered table-hover '>
            <tr>
                <th>Leaveid</th>
                <th>Eid</th>
                <th>firstname</th>
                <th>lastname</th>
                <th>reason</th>
                <th>fromdate</th>
                <th>todate</th>
                <th>status</th>
                <th>Action</th>
            </tr>
            {
                leavedetails.map((leave)=>
                <tr>
                    <td>{leave.id}</td>
                    <td>{leave.eid}</td>
                    <td>{leave.firstname}</td>
                    <td>{leave.lastname}</td>
                    <td>{leave.reason}</td>
                    <td>{leave.fromdate}</td>
                    <td>{leave.todate}</td>
                    <td>{leave.status}</td>
                    <td>
                        <button id='but' className='btn btn-success' onClick={()=>{updateleave(leave)}}  >Update</button>
                        <button id='but' className='btn btn-danger' onClick={()=>{deleteleave(leave.id)}}  >Delete</button>
                    </td>
                </tr>
                )
            }
        </table>
        {
            showModal?<div className="modal fade show d-block" tabIndex="-1">
    <div className="modal-dialog">
      <div className="modal-content">

        {/* HEADER */}
        <div className="modal-header">
          <h5 className="modal-title">Update Leave</h5>
          <button
            type="button"
            className="btn-close" onClick={()=>{setShowModal(false)}}></button>
        </div>

        {/* BODY */}
        <form onSubmit={updateleavedetail}>
          <div className="modal-body">

            <div className="mb-3">
              <label className="form-label">Reason</label>
              <input
                type="text"
                className="form-control"  value={reason} onChange={(e)=>{setReason(e.target.value)}}/>
            </div>

            <div className="mb-3">
              <label className="form-label">From Date</label>
              <input
                type="date"
                className="form-control" value={fromdate} onChange={(e)=>{setFromdate(e.target.value)}}/>
            </div>

            <div className="mb-3">
              <label className="form-label">To Date</label>
              <input
                type="date"
                className="form-control" value={todate} onChange={(e)=>{setTodate(e.target.value)}}
              
                
              />
            </div>

          </div>

          {/* FOOTER */}
          <div className="modal-footer">
            <button type="submit"  className="btn btn-success">
              Update
            </button>
            <button
              type="button"
              className="btn btn-secondary"
             
            >
              Cancel
            </button>
          </div>
        </form>

      </div>
    </div>
  </div>:null
        }
        
    </div>
  )
}
