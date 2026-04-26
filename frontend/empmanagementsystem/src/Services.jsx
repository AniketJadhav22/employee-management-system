import React from 'react'
import Adminnavbar from './Adminnavbar';
import EmpNavBar from './EmpNavBar';

export default function Services() {

  let user = JSON.parse(localStorage.getItem("userinfo"));
  return (
    <div>
      {user.role=="ADMIN"?<Adminnavbar></Adminnavbar>:<EmpNavBar></EmpNavBar>}
    <div className="container mt-5" style={{"backgroundColor": "lightpink","borderRadius":"20px"}}>
      <h2 className="text-center mb-4">Our Services</h2>

      <ul className="list-group">
        <li className="list-group-item">
          ✔ Employee Registration & Profile Management
        </li>
        <li className="list-group-item">
          ✔ Employee Update & Record Maintenance
        </li>
        <li className="list-group-item">
          ✔ Department & Designation Management
        </li>
        <li className="list-group-item">
          ✔ Secure Employee Data Storage
        </li>
        <li className="list-group-item">
          ✔ Role-based Access & Administration
        </li>
        <li className="list-group-item">
          ✔ Report Generation & Employee Tracking
        </li>
      </ul>

      <p className="mt-4">
        Our services aim to simplify HR operations and provide accurate employee
        insights for better decision-making.
      </p>
    </div>
    </div>
  )
}
