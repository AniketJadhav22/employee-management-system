import React from 'react'
import Adminnavbar from './Adminnavbar'
import "./Admin.css";


export default function Admin() {
  return (
    <div id='admin1'>
        
        <Adminnavbar></Adminnavbar>

        <h1 className='w-100 bg-danger text-light fs-1' style={{"height":"70px"}}
        >Welcome to Admin DashBoard</h1>
    </div>
  )
}
