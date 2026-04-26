import React from 'react'
import Adminnavbar from './Adminnavbar';
import EmpNavBar from './EmpNavBar';

export default function AboutUs() {

  let user = JSON.parse(localStorage.getItem("userinfo"));
  return (
    <div>
      {user.role=="ADMIN"?<Adminnavbar></Adminnavbar>:<EmpNavBar></EmpNavBar>}
     <div className="container mt-5" style={{"backgroundColor": "lightpink","borderRadius":"20px"}}>
      <div className="text-center mb-4">
        <h1 className="fw-bold">About Us</h1>
        <p className="text-muted fs-5">
          Smart solutions for smarter workforce management
        </p>
      </div>

      <div className="card shadow p-4 border-0">
        <p className="fs-5">
          Managing employees should not be complicated — and that’s exactly
          why we built the <strong>Employee Management System (EMS)</strong>.
        </p>

        <p>
          EMS is a modern web-based application designed to simplify how
          organizations manage their workforce. From onboarding new employees
          to maintaining records and tracking roles, our system brings
          everything together in one secure and easy-to-use platform.
        </p>

        <p>
          We believe that HR teams should spend less time on paperwork and more
          time on people. EMS automates routine tasks like adding, updating, and
          managing employee details, allowing companies to focus on growth and
          productivity.
        </p>

        <p>
          Built using powerful technologies such as
          <strong> React, Spring Boot, and MySQL</strong>, our system ensures
          speed, scalability, and reliability. Whether you’re a startup or a
          growing enterprise, EMS adapts to your needs.
        </p>

        <p className="fw-semibold text-primary">
          Our mission is simple:
        </p>

        <ul>
          <li>🚀 Make employee management fast and efficient</li>
          <li>🔒 Keep employee data secure and organized</li>
          <li>📊 Help organizations make better decisions</li>
          <li>🤝 Improve transparency between management and employees</li>
        </ul>

        <p className="mt-3">
          EMS is not just a project — it’s a step towards smarter and more
          human-centric workplace management.
        </p>
      </div>
    </div>
    </div>
  );
}
