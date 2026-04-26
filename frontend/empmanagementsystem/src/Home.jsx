import React from "react";
import Adminnavbar from "./Adminnavbar";
import "./Home.css";
import EmpNavBar from "./EmpNavBar";


export default function Home() {
  let user = JSON.parse(localStorage.getItem("userinfo"));
  return (
    <div>
      {" "}
      {user.role == "ADMIN" ? (
        <Adminnavbar></Adminnavbar>
      ) : (
        <EmpNavBar></EmpNavBar>
      )}{" "}
      {/* ===== HERO CAROUSEL ===== */}{" "}
      <div
        id="carouselExampleCaptions"
        className="carousel slide hero-carousel"
        data-bs-ride="carousel"
      >
        {" "}
        <div className="carousel-indicators">
          {" "}
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="0"
            className="active"
          ></button>{" "}
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="1"
          ></button>{" "}
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="2"
          ></button>{" "}
        </div>{" "}
        <div className="carousel-inner">
          {" "}
          <div className="carousel-item active">
            {" "}
            <img 
              src="./img/adminbg.png"
              className="d-block w-100"
              alt="slide1"
            />{" "}
            <div className="carousel-caption">
              {" "}
              <h1>Employee Management System</h1>{" "}
              <p>Smart solutions for modern workforce management</p>{" "}
            </div>{" "}
          </div>{" "}
          <div className="carousel-item">
            {" "}
            <img 
              src="./img/admin3.jpg"
              className="d-block w-100"
              alt="slide2"
            />{" "}
            <div className="carousel-caption">
              {" "}
              <h1>Powerful Admin Dashboard</h1>{" "}
              <p>Manage employees, roles and data efficiently</p>{" "}
            </div>{" "}
          </div>{" "}
          <div className="carousel-item">
            {" "}
            <img 
              src="./img/adminbg2.jpeg"
              className="d-block w-100"
              alt="slide3"
            />{" "}
            <div className="carousel-caption">
              {" "}
              <h1>Fast • Secure • Reliable</h1>{" "}
              <p>Built using React, Spring Boot & MySQL</p>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="prev"
        >
          {" "}
          <span className="carousel-control-prev-icon"></span>{" "}
        </button>{" "}
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="next"
        >
          {" "}
          <span className="carousel-control-next-icon"></span>{" "}
        </button>{" "}
      </div>{" "}
      {/* ===== FEATURES SECTION ===== */}{" "}
      <div className="container features-section">
        {" "}
        <h2 className="section-title">Why Choose EMS?</h2>{" "}
        <div className="row">
          {" "}
          <div className="col-md-4">
            {" "}
            <div className="feature-card">
              {" "}
              <h4>👥 Employee Management</h4>{" "}
              <p>Add, update, delete and manage employees easily.</p>{" "}
            </div>{" "}
          </div>{" "}
          <div className="col-md-4">
            {" "}
            <div className="feature-card">
              {" "}
              <h4>📊 Smart Dashboard</h4>{" "}
              <p>Search, filter and view employee data in real time.</p>{" "}
            </div>{" "}
          </div>{" "}
          <div className="col-md-4">
            {" "}
            <div className="feature-card">
              {" "}
              <h4>🔐 Secure System</h4>{" "}
              <p>Role-based access for Admin and Employees.</p>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      {/* ===== FOOTER ===== */}{" "}
      <footer className="home-footer">
        {" "}
        © 2025 Employee Management System | Developed by Aniket{" "}
      </footer>{" "}
    </div>
  );
}
