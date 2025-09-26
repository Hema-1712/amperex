import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card } from "react-bootstrap";
import { Form, Button, Alert } from "react-bootstrap";

import { FaBolt, FaLightbulb, FaTools, FaIndustry } from "react-icons/fa";
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import icon1 from '../assets/images/h1.jpg';
import img1 from '../assets/images/f1.jpg';
import img2 from '../assets/images/f2.jpg';
import img3 from '../assets/images/f3.jpg';
import imge1 from '../assets/images/m1.png';
import imge2 from '../assets/images/m2.png';
import imge3 from '../assets/images/m3.png';
import imge4 from '../assets/images/m4.png';
import imge5 from '../assets/images/m5.png';
import imge6 from '../assets/images/m6.png';

function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
 const projects = [
    {
      client: "Metro Builders Ltd.",
      story: "We supplied electrical wiring and switchgear for 5 high-rise residential projects across the city.",
    },
    {
      client: "Green Energy Solutions",
      story: "Partnered to deliver solar-compatible electrical components for renewable energy projects.",
    },
    {
      client: "Techno Industries",
      story: "Provided industrial-grade cables and equipment for large-scale manufacturing units.",
    },
  ];

  const testimonials = [
    {
      name: "Ravi Kumar",
      role: "Contractor",
      feedback: "Reliable suppliers! Always deliver on time and provide great customer service.",
    },
    {
      name: "Anita Sharma",
      role: "Engineer",
      feedback: "High-quality products at reasonable prices. Our go-to supplier for industrial projects.",
    },
    {
      name: "Suresh Patel",
      role: "Electrician",
      feedback: "Excellent support team and quick responses to queries. Highly recommended.",
    },
  ];
  const categories = [
    { title: "Wires & Cables", icon: <FaBolt size={40} className="text-warning" /> },
    { title: "Lighting", icon: <FaLightbulb size={40} className="text-info" /> },
    { title: "Switchgear", icon: <FaTools size={40} className="text-success" /> },
    { title: "Industrial Equipment", icon: <FaIndustry size={40} className="text-primary" /> },
  ];

  const products = [
    {
      name: "High Voltage Cable",
      desc: "Durable and efficient for industrial projects.",
      img: img1,
    },
    {
      name: "LED Floodlight",
      desc: "Energy-saving lights for outdoor & indoor use.",
      img: img2,
    },
    {
      name: "Circuit Breaker",
      desc: "Reliable switchgear for safety and performance.",
      img: img3,
    },
  ];

  const brandLogos = [
    { name: "AURA", img: imge1 },
    { name: "HUBBELL", img: imge2 },
    { name: "LEVITON", img: imge3 },
    { name: "SIEMENS", img: imge4 },
    { name: "SQUARE-D", img: imge5 },
    { name: "KICHLER", img: imge6 },
  ];

    
const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    city: "",
    requirements: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Send formData to backend or email
    console.log("Dealer Application Submitted:", formData);
    setSubmitted(true);
    setFormData({
      name: "",
      company: "",
      email: "",
      phone: "",
      city: "",
      requirements: "",
    });
  };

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


  
    <div>
      {/* Hero Banner */}
      <div
        className="text-white text-center d-flex align-items-center mt-5"
        style={{
          height: "60vh",
          backgroundImage: `url(${icon1})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="w-100" style={{ backgroundColor: "rgba(0,0,0,0.5)", padding: "20px" }}>
          <h1>Powering Connections, Energizing Futures</h1>
          <p>Trusted electrical supplies for homes, businesses, and industries</p>
            <Link to="/shop" className="btn btn-warning btn-lg me-3">
                      Shop Now
                    </Link>
        </div>
      </div>

      {/* Categories */}
      <Container className="py-5">
        <h2 className="text-center mb-4">Categories</h2>
        <Row>
          {categories.map((cat, index) => (
            <Col md={3} sm={6} key={index} className="mb-4">
              <Card className="h-100 text-center shadow-sm p-3">
                <div className="mb-3">{cat.icon}</div>
                <Card.Title>{cat.title}</Card.Title>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Featured Products */}
      <Container className="py-5">
        <h2 className="text-center mb-4">Featured Products</h2>
        <Row>
          {products.map((prod, index) => (
            <Col md={4} key={index} className="mb-4">
              <Card className="h-100 shadow-sm">
                  <img src={prod.img} className='img-fluid' alt="electric supply" style={{borderRadius:'12px'}} />

                <Card.Body>
                  <Card.Title>{prod.name}</Card.Title>
                  <Card.Text>{prod.desc}</Card.Text>
                  <Button variant="primary">View Details</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
<Container className="py-5 text-center">
      <h2 className="mb-4">Brands We Supply</h2>
      <p className="mb-5">
        We proudly partner with top electrical brands to bring you reliable, certified, and high-quality products.
      </p>
      <Row>
        {brandLogos.map((brand, index) => (
          <Col key={index} xs={6} md={4} lg={3} className="mb-4">
            <Card className="shadow-sm border-0">
              <Card.Body>
                <img src={brand.img} alt={brand.name} className="img-fluid mb-2" />
                <h6>{brand.name}</h6>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>

  
    <Container className="py-5">
      <h2 className="text-center mb-4">Become a Dealer / Partner</h2>
      <p className="text-center text-light mb-5">
        Join our network and get access to top-quality electrical products with special dealer pricing.
      </p>

      {submitted && <Alert variant="success">Your application has been submitted successfully!</Alert>}

      <Row className="justify-content-center">
        <Col md={8}>
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6} className="mb-3">
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </Col>
              <Col md={6} className="mb-3">
                <Form.Control
                  type="text"
                  name="company"
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={handleChange}
                  required
                />
              </Col>
            </Row>
            <Row>
              <Col md={6} className="mb-3">
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Col>
              <Col md={6} className="mb-3">
                <Form.Control
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                name="city"
                placeholder="City / Location"
                value={formData.city}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Control
                as="textarea"
                rows={4}
                name="requirements"
                placeholder="Your Requirements / Message"
                value={formData.requirements}
                onChange={handleChange}
              />
            </Form.Group>
            <Button variant="success" type="submit">Submit Application</Button>
          </Form>
        </Col>
      </Row>
    </Container>
  

      {/* Stats Section */}
      <div className="text-white py-5 text-center">
        <Container>
          <Row>
            <Col md={3} sm={6} className="mb-3">
              <h3>20+</h3>
              <p>Years of Service</p>
            </Col>
            <Col md={3} sm={6} className="mb-3">
              <h3>500+</h3>
              <p>Products Delivered</p>
            </Col>
            <Col md={3} sm={6} className="mb-3">
              <h3>300+</h3>
              <p>Happy Clients</p>
            </Col>
            <Col md={3} sm={6} className="mb-3">
              <h3>50+</h3>
              <p>Cities Served</p>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Call to Action */}
      <Container className="py-5 text-center">
        <h2>Need Bulk Orders?</h2>
        <p>Contact us today for special pricing on large-scale projects.</p>
        <Button variant="success" size="lg">Get a Quote</Button>
      </Container>
    </div>
  

 

    <Container className="py-5">
      <h2 className="text-center mb-4">Our Community</h2>
      <p className="text-center mb-5">
        We are proud to serve contractors, businesses, and industries across the region.  
        Here are some stories and testimonials from our valued community.
      </p>

      {/* Client Projects Section */}
      <h3 className="mb-4">Client Stories</h3>
      <Row className="mb-5">
        {projects.map((proj, index) => (
          <Col md={4} key={index} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>{proj.client}</Card.Title>
                <Card.Text>{proj.story}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Testimonials Section */}
      <h3 className="mb-4">What Our Clients Say</h3>
      <Row>
        {testimonials.map((test, index) => (
          <Col md={4} key={index} className="mb-4">
            <Card className="h-100 shadow-sm p-3 text-center">
              <Card.Body>
                <Card.Text>"{test.feedback}"</Card.Text>
                <h6 className="mt-3 mb-0">{test.name}</h6>
                <small className="text-muted">{test.role}</small>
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
  
  export default Home;
  