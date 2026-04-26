import React from 'react'
import Adminnavbar from './Adminnavbar'
import EmpNavBar from './EmpNavBar';

export default function Contact() {

  let user = JSON.parse(localStorage.getItem("userinfo"));
  return (
    <div>
      {user.role=="ADMIN"?<Adminnavbar></Adminnavbar>:<EmpNavBar></EmpNavBar>}
     <div className="container mt-5" style={{"backgroundColor": "lightpink","borderRadius":"20px"}}>
      <h2 className="text-center mb-4">Contact Us</h2>

      <p className="text-center">
        Have questions or need support? Feel free to reach out to us.
      </p>

      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="mb-3">
            <label className="form-label-1">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="support@ems.com"
              disabled
            />
          </div>

          <div className="mb-3">
            <label className="form-label-1">Phone</label>
            <input
              type="text"
              className="form-control"
              placeholder="+91 98765 43210"
              disabled
            />
          </div>

          <div className="mb-3">
            <label className="form-label-1">Address</label>
            <textarea
              className="form-control"
              rows="3"
              placeholder="EMS Office, Pune, Maharashtra, India"
              disabled
            ></textarea>
          </div>

        </div>
      </div>
    </div>
    </div>
  )
}
