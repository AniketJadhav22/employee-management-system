package com.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.entity.LeaveApplication;
import com.repository.LeaveApplicationRepository;

@Service
public class LeaveApplicationService {

	@Autowired
	LeaveApplicationRepository lrepo;
	
	public LeaveApplication applyForLeave(LeaveApplication leave) {
		leave.setStatus("pending");
		return lrepo.save(leave);
	}
	
	public List<LeaveApplication> findAllLeaveDetails(){
		return lrepo.findAll();
	}
	
//	public LeaveApplication findLeaveById(Integer id) {
//        return lrepo.findById(id).orElse(null);
//    }
	
	public String deleteLeave(Integer id) {
		if(lrepo.existsById(id)) {
		lrepo.deleteById(id);
		return "Leave cancelled Successfully!";
		}
		return "Leave id not Found!";
	}
	
	public List<LeaveApplication> findLeaveListByEmpId(Integer eid) {
        return lrepo.findByEid(eid);
    }
	
	public LeaveApplication updateLeave(Integer id, LeaveApplication updatedLeave) {
		
	    LeaveApplication existLeave = lrepo.findById(id).orElse(null);
			
	    if (existLeave != null) {
	        existLeave.setFromdate(updatedLeave.getFromdate());
	        existLeave.setTodate(updatedLeave.getTodate());
	        existLeave.setReason(updatedLeave.getReason());
	        return lrepo.save(existLeave);
	    }
	    return null;
	}
	
	public String updateLeaveStatus(Integer id, String status) {

	    LeaveApplication leave = lrepo.findById(id).orElse(null);

	    if (leave == null) {
	        return "Leave not found";
	    }

	    leave.setStatus(status);
	    lrepo.save(leave);

	    return "Leave status updated successfully";
	}


}
