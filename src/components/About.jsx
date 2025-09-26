import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image from '../assets/images/a.jpg';

function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

  return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'cornsilk' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        AMPEREX
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-black d-flex align-items-center">Our Product</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-black d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-black d-flex align-items-center">Get in Touch</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/service" className="nav-link text-black d-flex align-items-center">Services</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-black d-flex align-items-center">Help & Support</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-black d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        {/* Cart Icon */}
        <li className="nav-item mx-2 mb-3">
          <Link
            to="/cart"
            className="btn btn-warning fw-bold d-flex align-items-center"
            style={{ fontSize: "1.2rem" }}
          >
            🛒
          </Link>
        </li>

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
<div className="container mt-5 mb-5">
  <img src={image} className='img-fluid' alt="electric supply" style={{borderRadius:'12px'}} />
</div>

        <div className="container py-5">
          <h1 className="display-4 fw-bold">Powering Connections, Energizing Futures</h1>
          <p className="lead text-light">
            Your trusted partner in reliable electrical supply and distribution.
          </p>
        </div>

      {/* Who We Are */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Who We Are</h2>
          <p className="text-light fs-5">
            At <b>AMPEREX</b>, we specialize in providing high-quality electrical supplies —
            from cables and wires to switchgear and industrial equipment. With years of experience,
            we ensure every product meets strict safety and performance standards.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className=" py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Our Mission & Vision</h2>
          <div className="row">
            <div className="col-md-6 mb-4">
              <div className="p-4 shadow rounded bg-white h-100">
                <h4 className="fw-bold">Mission</h4>
                <p className="text-dark">
                  Deliver top-grade electrical products at competitive prices with unmatched
                  customer service.
                </p>
              </div>
            </div>
            <div className="col-md-6 mb-4">
              <div className="p-4 shadow rounded bg-white h-100">
                <h4 className="fw-bold">Vision</h4>
                <p className="text-dark">
                  Become the most trusted and innovative electrical supply partner for homes,
                  industries, and businesses worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-5">Why Choose Us</h2>
          <div className="row g-4">
            <div className="col-md-3">
              <div className="p-4 shadow rounded h-100">
                <h1>⚡</h1>
                <h5 className="fw-bold mt-3">Wide Range</h5>
                <p className="text-light">From household wiring to industrial solutions.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-4 shadow rounded h-100">
                <h1>🛠</h1>
                <h5 className="fw-bold mt-3">Quality Assurance</h5>
                <p className="text-light">Certified, durable, and tested supplies.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-4 shadow rounded h-100">
                <h1>🚚</h1>
                <h5 className="fw-bold mt-3">Fast Delivery</h5>
                <p className="text-light">Reliable shipping across regions.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-4 shadow rounded h-100">
                <h1>🤝</h1>
                <h5 className="fw-bold mt-3">Customer Support</h5>
                <p className="text-light">Dedicated 24/7 service team.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-white py-5 text-center">
        <div className="container">
          <h2 className="fw-bold">Ready to Power Your Next Project?</h2>
          <p className="mb-4">Shop with us or get in touch for custom requirements.</p>
          <Link to="/shop" className="btn btn-warning btn-lg me-3">
            Shop Now
          </Link>
          <Link to="/contact" className="btn btn-outline-light btn-lg">
            Contact Us
          </Link>
        </div>
      </section>
    
 

    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               AMPEREX
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
                <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Bulk Order</a></li>
              <li><a href="#" >Blog</a></li>
                            <li><a href="#" >Support</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>
                            <li><a href="#" >Quality Check</a></li>
              <li><a href="#" >Careers</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p>APEREX &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default About;
  