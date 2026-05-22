import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/actions/authActions';
import './Navbar.css';

const NavigationBar = () => {
  const { isAuthenticated, user } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4 shadow sticky-top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="navbar-brand-animate">
          Bhartiya Politics
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" className="nav-item-animate">Home</Nav.Link>
            {isAuthenticated && (
              <>
                <Nav.Link as={Link} to="/create" className="nav-item-animate">Create Post</Nav.Link>
                <Nav.Link as={Link} to="/profile" className="nav-item-animate">Profile</Nav.Link>
              </>
            )}
          </Nav>
          <Nav>
            {isAuthenticated ? (
              <div className="d-flex align-items-center nav-item-animate">
                <Navbar.Text className="me-3 text-light">
                  Hello, <span className="text-info">{user?.username}</span>
                </Navbar.Text>
                <Button variant="outline-info" size="sm" onClick={handleLogout} className="logout-btn">
                  Sign Out
                </Button>
              </div>
            ) : (
              <>
                <Nav.Link as={Link} to="/login" className="nav-item-animate">Sign In</Nav.Link>
                <Nav.Link as={Link} to="/register" className="nav-item-animate">Register</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
