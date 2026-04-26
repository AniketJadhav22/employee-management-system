package com.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.dto.UserDTO;
import com.entity.User;
import com.repository.UserRepository;

@Service
public class UserService {
	
	@Autowired
	UserRepository urepo;
	
	public String registration(User u) {
		User existUser = urepo.findByUsername(u.getUsername());
		
		if(existUser == null) {
			urepo.save(u);
			return "Registration Successful!!!";
		}
		else {
			return "Username already existed! Plz try another username..";
		}
	}
	
	public User login(UserDTO userdto) {
		
		User existinguser = urepo.findByUsername(userdto.getUsername());
		
		if(existinguser == null) {
			return null;
		}
		else {
			if(userdto.getPassword().equals(existinguser.getPassword())){
				return existinguser;
			}
			else {
				return null;
			}
		}
		
	}
	
	
	

}
