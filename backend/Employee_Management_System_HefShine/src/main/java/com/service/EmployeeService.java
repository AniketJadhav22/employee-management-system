package com.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.entity.Employee;
import com.repository.EmployeeRepository;

@Service
public class EmployeeService {
	
	@Autowired
	EmployeeRepository erepo;
	
	//save
	//findall
	//findbyid
	//deletebyid
	//updatebyid
	
	//Save single Employee record
	public String addEmployee(Employee e) {
		erepo.save(e);
		
		return "Employee Record Added Successfully!!!!";
	}
	
	//FindAll Employee
	public List<Employee> findallEmployee(){
		return erepo.findAll();
	}
	
	//Find Employee By Id
	public Employee findEmployeeById(Integer eid) {
		return erepo.findById(eid).orElse(null);
	}
	
	//Delete Employee By Id
	public String deleteEmployeeById(Integer eid) {
		
		Employee existEmp = erepo.findById(eid).orElse(null);
		
		if(existEmp == null) {
			return "No record Found";
		}
		else {
			erepo.deleteById(eid);
			return "Employee Record Deleted Successfully!!!";
		}
	}
	
	//Update Employee By ID
	public String updateEmployeeById(Integer eid, Employee newEmp) {
		
		Employee existEmp = erepo.findById(eid).orElse(null);
		
		if(existEmp == null) {
			return "No Record Found for given Id";
		}
		if (
		        newEmp.getFirstname() == null &&
		        newEmp.getLastname() == null &&
		        newEmp.getEmail() == null &&
		        newEmp.getContactno() == 0 &&
		        newEmp.getGender() == null &&
		        newEmp.getDob() == null &&
		        newEmp.getAdharcardno() == 0 &&
		        newEmp.getPanno() == null &&
		        newEmp.getJoiningdate() == null &&
		        newEmp.getDept() == null &&
		        newEmp.getDesignation() == null &&
		        newEmp.getSalary() == 0 &&
		        newEmp.getReportingmanager() == null &&
		        newEmp.getExp() == 0 &&
		        newEmp.getAddress() == null &&
		        newEmp.getStatus() == null &&
		        newEmp.getProfile() == null
		    ) {
		        return "No new record provided for updation!";
		    }
		    if (newEmp.getFirstname() != null) { 
		    	existEmp.setFirstname(newEmp.getFirstname());
		    }
		    if (newEmp.getLastname() != null) { 
		    	existEmp.setLastname(newEmp.getLastname());
		    }
		    if (newEmp.getEmail() != null) { 
		    	existEmp.setEmail(newEmp.getEmail());
		    }
		    if (newEmp.getContactno() != 0) { 
		    	existEmp.setContactno(newEmp.getContactno());
		    }
		    if (newEmp.getGender() != null) { 
		    	existEmp.setGender(newEmp.getGender());
		    }
		    if (newEmp.getDob() != null) { 
		    	existEmp.setDob(newEmp.getDob());
		    }
		    if (newEmp.getAdharcardno() != 0) { 
		    	existEmp.setAdharcardno(newEmp.getAdharcardno());
		    }
		    if (newEmp.getPanno() != null) {
		    	existEmp.setPanno(newEmp.getPanno());
		    }
		    if (newEmp.getJoiningdate() != null) {
		    	existEmp.setJoiningdate(newEmp.getJoiningdate());
		    }
		    if (newEmp.getDept() != null) {
		    	existEmp.setDept(newEmp.getDept());
		    }
		    if (newEmp.getDesignation() != null) {
		    	existEmp.setDesignation(newEmp.getDesignation());
		    }
		    if (newEmp.getSalary() != 0) {
		    	existEmp.setSalary(newEmp.getSalary());
		    }
		    if (newEmp.getReportingmanager() != null) {
		    	existEmp.setReportingmanager(newEmp.getReportingmanager());
		    }
		    if (newEmp.getExp() != 0) {
		    	existEmp.setExp(newEmp.getExp());
		    }
		    if (newEmp.getAddress() != null) {
		    	existEmp.setAddress(newEmp.getAddress());
		    }
		    if (newEmp.getStatus() != null) {
		    	existEmp.setStatus(newEmp.getStatus());
		    }
		    if (newEmp.getProfile() != null) {
		    	existEmp.setProfile(newEmp.getProfile());
		    }
		    
		    erepo.save(existEmp);

		    return "Employee Record Updated Successfully!";
	}
	
	public List<Employee> findbyfirstname(String firstname){
		return erepo.findByFirstname(firstname);
	}
	
	public List<Employee> findbylastname(String lastname){
		return erepo.findByLastname(lastname);
		
	}
	public List<Employee> findbydesignation(String designation){
		return erepo.findByDesignation(designation);
	}
	
	public List<Employee> findbydept(String dept){
		return erepo.findByDept(dept);
	}
	
	

}
