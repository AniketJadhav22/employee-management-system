import axios from "axios";
import React, { useEffect, useState } from "react";
import EmpNavBar from "./EmpNavBar";

export default function EmployeeDashboard() {

  const app = process.env.REACT_APP_API_URL;

  //let app = "http://13.232.127.40:8080/Employee_Management_System_HefShine-0.0.1-SNAPSHOT";

  let [employees, setEmployees] = useState([]);
  let [searchResult, setSearchResult] = useState([]);

  let [searchfirstname, setSearchfirstname] = useState("");
  let [searchlastname, setSearchlastname] = useState("");
  let [searchdesig, setSearchdesig] = useState("");
  let [searchdept, setSearchdept] = useState("");

  // ===== SEARCH FUNCTIONS (same as GetEmployee) =====

  let searchByFirstname = () => {
    axios
      .get(`${app}/findbyfirstname?firstname=${searchfirstname}`)
      .then((response) => {
        setSearchResult(response.data);
        setSearchfirstname("");
      })
      .catch(() => {
        alert("Error in search by firstname");
      });
  };

  let searchByLastname = () => {
    axios
      .get(`${app}/findbylastname?lastname=${searchlastname}`)
      .then((response) => {
        setSearchResult(response.data);
        setSearchlastname("");
      })
      .catch(() => {
        alert("Error in search by lastname");
      });
  };

  let searchByDesig = () => {
    axios
      .get(`${app}/findbydesignation?designation=${searchdesig}`)
      .then((response) => {
        setSearchResult(response.data);
        setSearchdesig("");
      })
      .catch(() => {
        alert("Error in search by designation");
      });
  };

  let searchByDept = () => {
    axios
      .get(`${app}/findbydept?dept=${searchdept}`)
      .then((response) => {
        setSearchResult(response.data);
        setSearchdept("");
      })
      .catch(() => {
        alert("Error in search by department");
      });
  };

  // ===== FETCH ALL EMPLOYEES =====
  useEffect(() => {
    axios
      .get(`${app}/findallEmployee`)
      .then((response) => {
        setEmployees(response.data);
      })
      .catch(() => {
        alert("Unable to load employees");
      });
  }, []);

  return (
    <div>
      <EmpNavBar></EmpNavBar>
      <h1 className="fs-1 bg-danger">Welcome To Employee DashBoard</h1>
      
    <div className="container mt-4">

      <h1 className='w-100 bg-danger text-light fs-1' style={{"height":"50px"}}>Employee DashBoard</h1>

      {/* 🔍 SEARCH SECTION */}
      <div className="row mb-4">
        <div className="col-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search by firstname"
            value={searchfirstname}
            onChange={(e) => setSearchfirstname(e.target.value)}
          />
          <button className="btn btn-warning w-100 mt-2" onClick={searchByFirstname}>
            Search
          </button>
        </div>

        <div className="col-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search by lastname"
            value={searchlastname}
            onChange={(e) => setSearchlastname(e.target.value)}
          />
          <button className="btn btn-warning w-100 mt-2" onClick={searchByLastname}>
            Search
          </button>
        </div>

        <div className="col-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search by designation"
            value={searchdesig}
            onChange={(e) => setSearchdesig(e.target.value)}
          />
          <button className="btn btn-warning w-100 mt-2" onClick={searchByDesig}>
            Search
          </button>
        </div>

        <div className="col-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search by department"
            value={searchdept}
            onChange={(e) => setSearchdept(e.target.value)}
          />
          <button className="btn btn-warning w-100 mt-2" onClick={searchByDept}>
            Search
          </button>
        </div>
      </div>

      {/* 👨‍💼 EMPLOYEE CARDS */}
      <div className="row">
        {(searchResult.length > 0 ? searchResult : employees).map((emp) => (
          <div className="col-md-2 mb-4" key={emp.eid}>
            <div className="card h-200 shadow">

              {emp.profile ? (
                <img
                  src={emp.profile}
                  className="card-img-top"
                  alt="profile"
                  style={{ height: "200px", objectFit: "cover" }}
                />
              ) : (
                <div
                  className="bg-secondary text-white d-flex align-items-center justify-content-center"
                  style={{ height: "200px" }}
                >
                  No Image
                </div>
              )}

              <div className="card-body">
                <h5 className="card-title">
                  {emp.firstname} {emp.lastname}
                </h5>

                <p className="card-text">
                  <strong>Department:</strong> {emp.dept} <br />
                  <strong>Designation:</strong> {emp.designation} <br />
                  <strong>Contact:</strong> {emp.contactno} <br />
                  <strong>Email:</strong> {emp.email} <br />
                  <strong>DOB:</strong> {emp.dob}
                </p>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
    </div>
  );
}

