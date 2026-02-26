import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { Link, useLocation } from "react-router";

const Navigation = ({ user, handleLogout }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <Navbar bg="light" expand="md" className="border-bottom">
      <Container>
        <Navbar.Brand as={Link} to="/" className="text-primary fw-bold fs-4">
          📚 LearnHub
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link
              as={Link}
              to="/dashboard"
              className={isActive("/dashboard") ? "active" : ""}
            >
              Dashboard
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/courses"
              className={isActive("/courses") ? "active" : ""}
            >
              All Courses
            </Nav.Link>
          </Nav>

          <div className="d-flex align-items-center gap-3">
            {user ? (
              <>
                <span className="text-muted small">Welcome, {user.name}!</span>
                <Button variant="outline-primary" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <div className="d-flex gap-2">
                  <Link to="/login">
                    <Button variant="outline-primary">Login</Button>
                  </Link>
                  <Link to="/signup">
                    <Button>Sign Up</Button>
                  </Link>
                </div>
              </>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
