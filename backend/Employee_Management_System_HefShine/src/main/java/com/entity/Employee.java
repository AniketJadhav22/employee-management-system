package com.entity;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Employee {
	
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	Integer eid;
	String firstname;
	String lastname;
	String email;
	long contactno;
	String gender;
	LocalDate dob; //yyyy/mm/dd
	long adharcardno;
	String panno;
	
	LocalDate joiningdate;
	String dept;
	String designation;
	double salary;
	String reportingmanager;
	double exp;
	String address;
	String status;
	String profile;
	public Employee() {
		super();
	}
	public Employee(Integer eid, String firstname, String lastname, String email, long contactno, String gender,
			LocalDate dob, long adharcardno, String panno, LocalDate joiningdate, String dept, String designation,
			double salary, String reportingmanager, double exp, String address, String status, String profile) {
		super();
		this.eid = eid;
		this.firstname = firstname;
		this.lastname = lastname;
		this.email = email;
		this.contactno = contactno;
		this.gender = gender;
		this.dob = dob;
		this.adharcardno = adharcardno;
		this.panno = panno;
		this.joiningdate = joiningdate;
		this.dept = dept;
		this.designation = designation;
		this.salary = salary;
		this.reportingmanager = reportingmanager;
		this.exp = exp;
		this.address = address;
		this.status = status;
		this.profile = profile;
	}
	public Integer getEid() {
		return eid;
	}
	public void setEid(int eid) {
		this.eid = eid;
	}
	public String getFirstname() {
		return firstname;
	}
	public void setFirstname(String firstname) {
		this.firstname = firstname;
	}
	public String getLastname() {
		return lastname;
	}
	public void setLastname(String lastname) {
		this.lastname = lastname;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public long getContactno() {
		return contactno;
	}
	public void setContactno(long contactno) {
		this.contactno = contactno;
	}
	public String getGender() {
		return gender;
	}
	public void setGender(String gender) {
		this.gender = gender;
	}
	public LocalDate getDob() {
		return dob;
	}
	public void setDob(LocalDate dob) {
		this.dob = dob;
	}
	public long getAdharcardno() {
		return adharcardno;
	}
	public void setAdharcardno(long adharcardno) {
		this.adharcardno = adharcardno;
	}
	public String getPanno() {
		return panno;
	}
	public void setPanno(String panno) {
		this.panno = panno;
	}
	public LocalDate getJoiningdate() {
		return joiningdate;
	}
	public void setJoiningdate(LocalDate joiningdate) {
		this.joiningdate = joiningdate;
	}
	public String getDept() {
		return dept;
	}
	public void setDept(String dept) {
		this.dept = dept;
	}
	public String getDesignation() {
		return designation;
	}
	public void setDesignation(String designation) {
		this.designation = designation;
	}
	public double getSalary() {
		return salary;
	}
	public void setSalary(double salary) {
		this.salary = salary;
	}
	public String getReportingmanager() {
		return reportingmanager;
	}
	public void setReportingmanager(String reportingmanager) {
		this.reportingmanager = reportingmanager;
	}
	public double getExp() {
		return exp;
	}
	public void setExp(double exp) {
		this.exp = exp;
	}
	public String getAddress() {
		return address;
	}
	public void setAddress(String address) {
		this.address = address;
	}
	public String getStatus() {
		return status;
	}
	public void setStatus(String status) {
		this.status = status;
	}
	public String getProfile() {
		return profile;
	}
	public void setProfile(String profile) {
		this.profile = profile;
	}
	
	
	

}
