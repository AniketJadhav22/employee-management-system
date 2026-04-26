package com.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.entity.LeaveApplication;
import com.service.LeaveApplicationService;

@RestController
@CrossOrigin
public class LeaveApplicationController {
	
	@Autowired
	LeaveApplicationService service;
	
	@PostMapping("/applyforleave")
	public ResponseEntity<LeaveApplication> applyForLeave(@RequestBody LeaveApplication leave) {

        LeaveApplication savedLeave = service.applyForLeave(leave);
        return new ResponseEntity<>(savedLeave, HttpStatus.CREATED);
    }
	
	 @GetMapping("/displayallleave")
	    public ResponseEntity<List<LeaveApplication>> getAllLeaves() {

	        List<LeaveApplication> leaveList = service.findAllLeaveDetails();
	        return new ResponseEntity<>(leaveList, HttpStatus.OK);
	    }
//	 @GetMapping("/findbyleaveid")
//	 public LeaveApplication findLeaveById(@RequestParam Integer id) {
//		     return service.findLeaveById(id);
//		 
//	 }
	 
	 @GetMapping("/findbyemployeeid")
	    public ResponseEntity<List<LeaveApplication>> getLeaveByEmpId(
	            @RequestParam Integer eid) {

	        List<LeaveApplication> leaveList = service.findLeaveListByEmpId(eid);
	        return new ResponseEntity<>(leaveList, HttpStatus.OK);
	    }
	 
	 @DeleteMapping("/cancelleave")
	    public ResponseEntity<String> cancelLeave(
	            @RequestParam Integer id) {

	        String message = service.deleteLeave(id);
	        return new ResponseEntity<>(message, HttpStatus.OK);
	    }
	 
	 @PutMapping("/updateleave")
	    public ResponseEntity<LeaveApplication> updateLeave(@RequestParam Integer id, @RequestBody LeaveApplication updatedLeave) {

	        LeaveApplication leave = service.updateLeave(id, updatedLeave);

	        if (leave != null) {
	            return new ResponseEntity<>(leave, HttpStatus.OK);
	        }
	        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
	    }
	 @PutMapping("/updateleavestatus")
	 public String updateLeaveStatus(
	         @RequestParam Integer id,
	         @RequestParam String status) {

	     return service.updateLeaveStatus(id, status);
	 }

	

}
