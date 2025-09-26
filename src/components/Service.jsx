import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import img1 from '../assets/images/b1.jpg';
import img2 from '../assets/images/b2.jpg';
import img3 from '../assets/images/b3.jpg';
import { FaBolt, FaTools, FaLightbulb, FaShippingFast, FaIndustry, FaHeadset } from "react-icons/fa";
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Service() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
const blogs = [
    {
      title: "Choosing the Right Electrical Wires",
      desc: "A guide to selecting safe and durable wires for your projects.",
      img: img1,
    },
    {
      title: "Switchgear Safety Basics",
      desc: "Learn the essential safety features of modern switchgear.",
      img: img2,
    },
    {
      title: "Energy-Efficient Lighting Trends",
      desc: "Discover the latest innovations in lighting technology.",
      img: img3,
    },
  ];
const downloads = [
    { title: "2025 Product Catalog", link: "#", type: "PDF" },
    { title: "Wiring Guidelines", link: "#", type: "PDF" },
    { title: "Installation Manual - Switchgear", link: "#", type: "PDF" },
    { title: "LED Lighting Specification Sheet", link: "#", type: "PDF" },
    { title: "Price List 2025", link: "#", type: "PDF" },
  ];
  const services = [
    {
      title: "Electrical Product Supply",
      desc: "We provide a wide range of wires, cables, switchgear, and industrial electrical products.",
      icon: <FaBolt size={40} className="text-primary" />,
    },
    {
      title: "Custom Solutions",
      desc: "Tailored electrical supply solutions to meet your industrial and commercial needs.",
      icon: <FaTools size={40} className="text-success" />,
    },
    {
      title: "Lighting Solutions",
      desc: "Energy-efficient LED and smart lighting systems for homes, offices, and factories.",
      icon: <FaLightbulb size={40} className="text-warning" />,
    },
    {
      title: "Fast Delivery",
      desc: "Reliable and on-time delivery of all electrical supplies, anywhere in your region.",
      icon: <FaShippingFast size={40} className="text-danger" />,
    },
    {
      title: "Industrial Projects",
      desc: "Supplying and supporting electrical requirements for large-scale industrial projects.",
      icon: <FaIndustry size={40} className="text-info" />,
    },
    {
      title: "24/7 Support",
      desc: "Dedicated customer support to assist you with product selection and troubleshooting.",
      icon: <FaHeadset size={40} className="text-secondary" />,
    },
  ];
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

  

    <Container className="py-5">
      <h2 className="text-center mb-4">Our Services</h2>
      <Row>
        {services.map((service, index) => (
          <Col md={4} sm={6} key={index} className="mb-4">
            <Card className="h-100 text-center shadow-sm p-3">
              <div className="mb-3">{service.icon}</div>
              <Card.Body>
                <Card.Title>{service.title}</Card.Title>
                <Card.Text>{service.desc}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
 

  

    <Container className="py-5">
      <h2 className="text-center mb-4">Our Blog</h2>
      <Row>
        {blogs.map((blog, index) => (
          <Col md={4} key={index} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img variant="top" src={blog.img} />
              <Card.Body>
                <Card.Title>{blog.title}</Card.Title>
                <Card.Text>{blog.desc}</Card.Text>
                <Button variant="primary">Read More</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>

  

    <Container className="py-5">
      <h2 className="text-center mb-4">Download Center</h2>
      <p className="text-center mb-5">
        Access product catalogs, manuals, and guides for easy reference.
      </p>
      <Row>
        {downloads.map((doc, index) => (
          <Col md={4} lg={3} key={index} className="mb-4">
            <Card className="shadow-sm h-100 text-center p-3">
              <Card.Body>
                <Card.Title>{doc.title}</Card.Title>
                <Card.Text>Type: {doc.type}</Card.Text>
                <Button variant="primary" href={doc.link} target="_blank">Download</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  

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
  
  export default Service;
  