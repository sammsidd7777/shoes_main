import React from "react";
import { Nav, Container, Button, Navbar } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

const NavbarAdmin = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove user/admin session or token
    localStorage.removeItem("admin_token");
    navigate("/login"); // redirect to login page
  };

  return (
    <Navbar
      expand="lg"
      className="shadow-sm navbar-admin"
    >
      <Container>
        <Navbar.Brand className="brand-text">Admin Portal</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <Nav.Link as={Link} className={` ${location.pathname ===  "/admin/Dashboard" ? "active" : ""}`} to="/admin/">Dashboard</Nav.Link>
            <Nav.Link as={Link} className={` ${location.pathname === "/admin/customerList" ? "active" : ""}`} to="/admin/customerList">Customer</Nav.Link>
            <Nav.Link as={Link} className={` ${location.pathname === "/admin/productList" ? "active" : ""}`} to="/admin/productList">Products</Nav.Link>
          </Nav>

          <Nav className="d-flex align-items-center gap-3">
            <Nav.Link className="notification">
              <span role="img" aria-label="bell">🔔</span>
            </Nav.Link>
            <Button variant="outline-dark" onClick={handleLogout}>Log Out</Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarAdmin;
