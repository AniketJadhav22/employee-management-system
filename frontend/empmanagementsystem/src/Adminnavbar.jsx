import React from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

export default function Adminnavbar() {

  let navigate = useNavigate();

  let user = JSON.parse(localStorage.getItem("userinfo"));

  let logout = ()=>{
    navigate("/")
  }


  return (
    <div>

        <nav class="navbar navbar-expand-lg navbar-light bg-dark">
  <div class="container-fluid">
    <a class="navbar-brand text-light fs-3" href="#" >🤖Employee Management System</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>


    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul>
        <li></li>
        <li></li>
        <li></li>
      </ul>
      <ul></ul>
      

      <ul class="navbar-nav me-auto mb-2 mb-lg-0 fs-1">

        <li class="nav-item " >
          <Link to="/home" className='nav-link active text-light fs-5' >Home</Link>
        </li>

        <li class="nav-item">
          <Link to="/addemployee" className='nav-link  text-light fs-5' >AddEmployee</Link>
        </li>

        <li class="nav-item">
          <Link to="/getallemployee" className='nav-link text-light fs-5' >GetEmployee</Link>
        </li>

        <li class="nav-item">
          <Link to="/viewleaves" className='nav-link  text-light fs-5' >View Leaves</Link>
        </li>

        <li class="nav-item">
          <Link to="/about" className='nav-link  text-light fs-5' >About Us</Link>
        </li>

        <li class="nav-item">
          <Link to="/service" className='nav-link  text-light fs-5' > Services</Link>
        </li>

        <li class="nav-item">
          <Link to="/contact" className='nav-link  text-light fs-5' >Contact</Link>
        </li>

        {/* <li class="nav-item">
          <Link to="/employeedashboard" className='nav-link  text-light fs-5' >Employee_DashBoard</Link>
        </li> */}

        

      </ul>

      {/* <form class="d-flex">
        <input class="form-control form-control-lg me-2 w-75 " type="search" placeholder="Search" aria-label="Search"></input>
        <button class="btn btn-outline-danger" style={{"color":"white"}} type="submit">Search</button>
      </form> */}

      <p className='text-light fs-3'>Welcome ,{user.firstname}</p>
      <button className='btn1 btn-light text-red fs-3' onClick={logout}>Logout</button>
     
    </div>
  </div>
</nav>
    </div>
  )
}
