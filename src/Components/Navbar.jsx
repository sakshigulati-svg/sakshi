import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import {Link} from "react-router-dom";



function MyNavbar() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand as={Link} to="/">Technogap</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
   <Nav.Link as={Link} to="/comments">Api Ftech</Nav.Link>

            <Nav.Link as={Link} to="/">Home</Nav.Link>
   <Nav.Link as={Link} to="/contact">Contact us</Nav.Link>

            <Nav.Link as={Link} to="/about">About Us</Nav.Link>
            <NavDropdown title="Dropdown" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">More</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/alert">
                Fix Bugs
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/count">Help</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item  Item as={Link} to="/form">
                Contact Us
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;