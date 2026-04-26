package com.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.entity.Employee;
import com.service.EmployeeService;

@RestController
@CrossOrigin
public class EmployeeController {
	
	@Autowired
	EmployeeService eserve;
	
	//Save
	@PostMapping("/addEmployee")
	public String addEmployee(@RequestBody Employee e) {
		return eserve.addEmployee(e);
	}
	//FindAll
	@GetMapping("/findallEmployee")
	public List<Employee> findallEmployee(){
		return eserve.findallEmployee();
	}
	//FindById
	@GetMapping("/findEmployeeById")
	public Employee findEmployeeById(@RequestParam Integer eid) {
		return eserve.findEmployeeById(eid);
	}
	//DeleteById
	@DeleteMapping("/deleteEmployeeById")
	public String deleteEmployeeById(@RequestParam Integer eid) {
		return eserve.deleteEmployeeById(eid);
	}
	//UpdateById
	@PutMapping("/updateEmployeeById")
	public String updateEmployeeById(@RequestParam Integer eid, @RequestBody Employee newEmp) {
		return eserve.updateEmployeeById(eid, newEmp);
	}
	
	@GetMapping("/findbyfirstname")
	public List<Employee> findbyfirstname(String firstname){
		return eserve.findbyfirstname(firstname);
	}
	@GetMapping("/findbylastname")
	public List<Employee> findbylastname(String lastname){
		return eserve.findbylastname(lastname);
		
	}
	@GetMapping("/findbydesignation")
	public List<Employee> findbydesignation(String designation){
		return eserve.findbydesignation(designation);
	}
	@GetMapping("/findbydept")
	public List<Employee> findbydept(String dept){
		return eserve.findbydept(dept);
	}
	

}
