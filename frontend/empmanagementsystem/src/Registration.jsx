import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import axios from 'axios';
import "./Registration.css";


export default function Registration() {

  const app = process.env.REACT_APP_API_URL;
  //let app = "http://13.232.127.40:8080/Employee_Management_System_HefShine-0.0.1-SNAPSHOT";



    let [firstname,setFirstName]=useState("")
    let[lastname,setLastName]=useState("")
    let[email ,setEmail]=useState("")
    let[contactno,setContactNo]=useState(0)
    let[gender,setGender]=useState("")
    let[role,setRole]=useState("")
    let[eid,setEid]=useState(0)
    let[username,setUsername]=useState("")
    let[password,setPassword]=useState("")
    let[confirmpassword,setConfirmpassword]=useState("")

    let [isRegistered,setIsRegistered] = useState(false);

    let navigate = useNavigate();




    let Register=(event)=>
    {
          event.preventDefault();
          let userdata={firstname,lastname,email,contactno,gender,role,eid,username,password,confirmpassword}
          axios.post(`${app}/register`,userdata)
          .then((response)=>
        {
            alert(response.data);
            setFirstName("");
            setLastName("")
            setEmail("")
            setGender("")
            setContactNo(0)
            setEid(0)
            setUsername("")
            setPassword("")
            setRole("")
            setConfirmpassword("")
            setIsRegistered(true);

        })
          .catch((error)=>{
            alert("registration fail");
          })
    }

    // let Login = (event) =>{
    //   event.preventDefault();
    //   let logindata = {username,password}

    //   axios.post((response)=>{

    //   })
    //   .catch(()=>{

    //   })
    // }

    let userlogin = (e)=>{
      e.preventDefault();
      let logindata = {username,password}
      axios.post(`${app}/login`,logindata)
      .then((response)=>{
        let user = response.data;

        localStorage.setItem("userinfo",JSON.stringify(user));  //use to store data temporarily

        if (user.role=="ADMIN") {

          navigate("/admin");
          
        }
        else{
          navigate("/employeedashboard")
        }
      })
      .catch((error)=>{

       if (error.response?.data) {
    alert(error.response.data);
  } else {
    alert("Server not reachable or network error");
  }

      })
    }

    return (
      <div class = "container1">
  <div className="auth-page">
    <div className="auth-card">
      { !isRegistered ?

      <form onSubmit={Register} className="auth-form">
        <h2>User Registration</h2>

        <div className="form-group">
          <label>First Name</label>
          <input type="text" value={firstname}
            onChange={(e)=>setFirstName(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input type="text" value={lastname}
            onChange={(e)=>setLastName(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input type="email" value={email}
            onChange={(e)=>setEmail(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Contact No</label>
          <input type="number"
            onChange={(e)=>setContactNo(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Gender</label>
          <div className="radio-group">
            <label><input type="radio" name="gender" value="Male"
              onChange={(e)=>setGender(e.target.value)} /> Male</label>
            <label><input type="radio" name="gender" value="Female"
              onChange={(e)=>setGender(e.target.value)} /> Female</label>
              <label><input type="radio" name="gender" value="Other"
              onChange={(e)=>setGender(e.target.value)} /> Other</label>
          </div>
        </div>

        <div className="form-group">
          <label>Role</label>
          <select value={role} onChange={(e)=>setRole(e.target.value)}>
            <option value="">Select Role</option>
            <option value="USER">User</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>

        <div className="form-group">
          <label>Employee ID</label>
          <input type="number" value={eid}
            onChange={(e)=>setEid(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Username</label>
          <input type="text" value={username}
            onChange={(e)=>setUsername(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input type="password" value={password}
            onChange={(e)=>setPassword(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Confirm Password</label>
          <input type="password" value={confirmpassword}
            onChange={(e)=>setConfirmpassword(e.target.value)} required />
        </div>

        <button className="btn primary-btn">Register</button>
        <button type="button" className="btn link-btn"
          onClick={()=>setIsRegistered(true)}>
          Already Registered? Login
        </button>

      </form>

      :

      <form onSubmit={userlogin} className="auth-form">
        <h2>Login</h2>

        <div className="form-group">
          <input type="text" placeholder="Username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)} />
        </div>

        <div className="form-group">
          <input type="password" placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)} />
        </div>

        <button className="btn primary-btn">Login</button>
        <button type="button" className="btn link-btn"
          onClick={()=>setIsRegistered(false)}>
          New User? Register
        </button>
      </form>
      }
    </div>
  </div>
  </div>
);

}