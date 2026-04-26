import logo from './logo.svg';
import './App.css';
import AddEmployee from './AddEmployee';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import GetEmployee from './GetEmployee';
import { BrowserRouter } from 'react-router-dom';
import UpdateEmployee from './UpdateEmployee';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Adminnavbar from './Adminnavbar';
import Admin from './Admin';
import Home from './Home';
import AboutUs from './AboutUs';
import Services from './Services';
import Contact from './Contact';
import EmployeeDashboard from './EmployeeDashboard';
import Registration from './Registration';
import LeaveApplication from './LeaveApplication';
import ViewLeaveStatus from './ViewLeaveStatus';

import ApproveLeave from './ApproveLeave';

function App() {


  return (
    <div className="App">
    
     
     {/* <Adminnavbar></Adminnavbar> */}
     {/* <AddEmployee></AddEmployee> */}
     {/* <GetEmployee></GetEmployee> */}
     {/* <Admin></Admin> */}
     
     
     <Routes>

        <Route path='/home' element = {<Home></Home>} ></Route>
        
        <Route>
        <Route path='/addemployee' element = {<AddEmployee></AddEmployee>}></Route>
        <Route path='/getallemployee' element = {<GetEmployee></GetEmployee>}>
        </Route>
        <Route path = '/updateEmployee/:eid' element = {<UpdateEmployee></UpdateEmployee>}></Route>

        <Route path='/admin' element = {<Admin></Admin>}></Route>
        
        <Route path='/about' element = {<AboutUs></AboutUs>} ></Route>
        <Route path='/service' element = {<Services></Services>} ></Route>
        <Route path='/contact' element = {<Contact></Contact>} ></Route>
        <Route path='/employeedashboard' element = {<EmployeeDashboard></EmployeeDashboard>}></Route>
        <Route path='/' element = {<Registration></Registration>} ></Route>
        <Route path='/leaveapplication' element={<LeaveApplication></LeaveApplication>}></Route>
        <Route path='/viewleavedetail' element = {<ViewLeaveStatus></ViewLeaveStatus>}></Route>
       <Route path='/viewleaves' element = {<ApproveLeave></ApproveLeave>}></Route>


      </Route>
     </Routes>

     
    </div>
  );
}

export default App;
