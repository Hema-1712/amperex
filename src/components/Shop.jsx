import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../assets/images/f1.jpg';
import img2 from '../assets/images/f2.jpg';
import img3 from '../assets/images/f3.jpg';
import img4 from '../assets/images/f4.jpg';
import img5 from '../assets/images/f5.jpg';
import img6 from '../assets/images/f6.jpg';
import img7 from '../assets/images/f7.jpg';
import img8 from '../assets/images/f8.jpg';
import img9 from '../assets/images/f9.jpg';
import img10 from '../assets/images/f10.jpg';
import img11 from '../assets/images/f11.jpg';
import img12 from '../assets/images/f12.jpg';

function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const allProducts = [
    { name: "High Voltage Cable", category: "Wires", price: 1200, img: img1 },
    { name: "LED Bulb Pack", category: "Lighting", price: 500, img: img2 },
    { name: "Circuit Breaker", category: "Switchgear", price: 1500, img: img3 },
    { name: "Industrial Motor", category: "Industrial", price: 5000, img: img4 },
    { name: "Floodlight", category: "Lighting", price: 2500, img: img5 },
    { name: "Copper Wire Roll", category: "Wires", price: 2000, img: img6 },
    { name: "Mini LED Panel", category: "Lighting", price: 900, img: img7 },
    { name: "Power Extension Board", category: "Switchgear", price: 700, img: img8 },
    { name: "3-Phase Transformer", category: "Industrial", price: 12000, img: img9 },
    { name: "Smart Switch", category: "Switchgear", price: 1800, img: img10 },
    { name: "Aluminum Wire Coil", category: "Wires", price: 1500, img: img11 },
    { name: "Emergency Tube Light", category: "Lighting", price: 1300, img: img12},
  ];

  const [products, setProducts] = useState(allProducts);
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [search, setSearch] = useState("");

  // Filter by category
  const handleCategoryChange = (e) => {
    const selected = e.target.value;
    setCategory(selected);
    let filtered = allProducts;
    if (selected !== "All") {
      filtered = filtered.filter((p) => p.category === selected);
    }
    if (search) {
      filtered = filtered.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
    }
    setProducts(filtered);
  };

  // Sort products
  const handleSortChange = (e) => {
    const selected = e.target.value;
    setSort(selected);
    let sorted = [...products];
    if (selected === "low-high") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (selected === "high-low") {
      sorted.sort((a, b) => b.price - a.price);
    }
    setProducts(sorted);
  };

  // Search products
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    let filtered = allProducts;
    if (category !== "All") {
      filtered = filtered.filter((p) => p.category === category);
    }
    if (value) {
      filtered = filtered.filter((p) => p.name.toLowerCase().includes(value.toLowerCase()));
    }
    setProducts(filtered);
  };

  const timeline = [
    {
      year: "2005",
      title: "Humble Beginnings",
      desc: "Started as a small electrical shop catering to local electricians and contractors.",
    },
    {
      year: "2010",
      title: "Expansion",
      desc: "Expanded into wholesale distribution with a wider range of electrical products.",
    },
    {
      year: "2015",
      title: "Industrial Supplies",
      desc: "Began serving large industries and infrastructure projects across multiple cities.",
    },
    {
      year: "2020",
      title: "Digital Transformation",
      desc: "Launched our online platform to make electrical supplies accessible nationwide.",
    },
    {
      year: "2023",
      title: "Community & Growth",
      desc: "Built a strong client community with contractors, builders, and engineers.",
    },
  ];

  const guides = [
    {
      title: "Electrical Safety Tips",
      desc: "A quick guide to ensure safety while handling electrical equipment.",
      link: "#",
    },
    {
      title: "Wire Size Selection",
      desc: "Learn how to choose the correct wire size for residential and industrial use.",
      link: "#",
    },
    {
      title: "Energy Saving Guide",
      desc: "Tips on reducing electricity consumption with efficient products.",
      link: "#",
    },
    {
      title: "Product Catalog 2025",
      desc: "Download our complete catalog of electrical supplies.",
      link: "#",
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
      <h2 className="text-center mb-4">Shop Our Products</h2>

      {/* Filters */}
      <Row className="mb-4">
        <Col md={4} className="mb-2">
          <Form.Select value={category} onChange={handleCategoryChange}>
            <option value="All">All Categories</option>
            <option value="Wires">Wires & Cables</option>
            <option value="Lighting">Lighting</option>
            <option value="Switchgear">Switchgear</option>
            <option value="Industrial">Industrial Equipment</option>
          </Form.Select>
        </Col>
        <Col md={4} className="mb-2">
          <Form.Select value={sort} onChange={handleSortChange}>
            <option value="default">Sort By</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </Form.Select>
        </Col>
        <Col md={4} className="mb-2">
          <Form.Control
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={handleSearchChange}
          />
        </Col>
      </Row>

      {/* Product Grid */}
      <Row>
        {products.length > 0 ? (
          products.map((prod, index) => (
            <Col md={4} sm={6} key={index} className="mb-4">
              <Card className="h-100 shadow-sm">
                                  <img src={prod.img} className='img-fluid' alt="electric supply" style={{borderRadius:'12px'}} />

                <Card.Body>
                  <Card.Title>{prod.name}</Card.Title>
                  <Card.Text>Category: {prod.category}</Card.Text>
                  <Card.Text>
                    <strong>₹{prod.price}</strong>
                  </Card.Text>
                  <Button variant="primary">Add to Cart</Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <p className="text-center mt-4">No products found.</p>
        )}
      </Row>
    </Container>
    <Container className="py-5">
      <h2 className="text-center mb-4">Our Story</h2>
      <p className="text-center text-light mb-5">
        From humble beginnings to powering industries, here’s a look at our journey of trust and growth.
      </p>

      <Row>
        {timeline.map((item, index) => (
          <Col md={6} key={index} className="mb-4">
            <Card className="shadow-sm h-100">
              <Card.Body>
                <h4 className="text-primary">{item.year}</h4>
                <Card.Title>{item.title}</Card.Title>
                <Card.Text>{item.desc}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>


  

    <Container className="py-5">
      <h2 className="text-center mb-4">Resources & Guides</h2>
      <p className="text-center mb-5">
        Explore our knowledge base with helpful articles, technical guides, and downloadable catalogs.
      </p>
      <Row>
        {guides.map((guide, index) => (
          <Col md={6} lg={4} key={index} className="mb-4">
            <Card className="shadow-sm h-100">
              <Card.Body>
                <Card.Title>{guide.title}</Card.Title>
                <Card.Text>{guide.desc}</Card.Text>
                <Button variant="primary" href={guide.link}>
                  Read More
                </Button>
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
  
  export default Shop;
  