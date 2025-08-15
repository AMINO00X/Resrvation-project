import { Navbar, Nav, NavDropdown, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

export default function AppNavbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4 shadow">
      <Container>
        <Navbar.Brand as={Link} to="/">🏨 Mini-Airbnb</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>

            {user && (
              <Nav.Link as={Link} to="/my-reservations">My Reservations</Nav.Link>
            )}

            {user?.isAdmin && (
              <>
                <Nav.Link as={Link} to="/dashboard">Admin Dashboard</Nav.Link>
                <Nav.Link as={Link} to="/create-room">Create Room</Nav.Link>
              </>
            )}
          </Nav>

          <Nav>
            {!user ? (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            ) : (
              <NavDropdown title={`👤 ${user.name}`} id="user-nav-dropdown" align="end">
                <NavDropdown.Item as={Link} to="/my-reservations">
                  My Reservations
                </NavDropdown.Item>
                {user.isAdmin && (
                  <>
                    <NavDropdown.Item as={Link} to="/dashboard">
                      Admin Dashboard
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/create-room">
                      Create Room
                    </NavDropdown.Item>
                  </>
                )}
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout} className="text-danger">
                  Logout
                </NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
