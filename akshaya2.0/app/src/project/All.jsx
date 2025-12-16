import { Container, Card, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { Navbar, Nav, Button } from "react-bootstrap";

function All() {
    const navigate = useNavigate();

    const handleDomainChange = (e) => {
      const selectedDomain = e.target.value;
      if (selectedDomain) {
        navigate(`/${selectedDomain}`);
      }
    };

  return (
     <>
     <Navbar
      expand="lg"
      bg="white"
      variant="light"
      className="shadow-sm navbar-custom"
      sticky="top"
    >
      <Container>
        <Navbar.Brand href="/" className="d-flex align-items-center">
          <img
            src="https://www.acetcbe.edu.in/wp-content/uploads/2023/06/logo-new-acet-may-2024-2.png"
            alt="Akshaya"
            height="38"
            className="me-2"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="mx-auto fw-semibold">
            <Nav.Link href="#home" className="px-3">
              Home
            </Nav.Link>
            <Nav.Link href="#about" className="px-3">
              About
            </Nav.Link>
            <Nav.Link href="#services" className="px-3">
              Services
            </Nav.Link>
            <Nav.Link href="#blogs" className="px-3">
              Blogs
            </Nav.Link>
            <Nav.Link href="#contact" className="px-3">
              Contact Us
            </Nav.Link>
            <Nav.Link href="#forms" className="px-3">
              Forms
            </Nav.Link>
          </Nav>
          <div className="d-flex gap-2">
            <Button
              variant="success"
              className="px-4 rounded-pill"
              size="sm"
            >
              Login
            </Button>
            <Button
              variant="warning"
              className="px-4 rounded-pill"
              size="sm"
            >
              Register
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    <div style={{ backgroundColor: "#f4f6f9" }}>
      <Container className="py-5">
        <Card className="shadow-sm mx-auto" style={{ maxWidth: "500px" }}>
          <Card.Header
            style={{
              backgroundColor: "#006400",
              color: "#ffffff",
              fontWeight: "600",
              fontSize: "1.2rem",
              textAlign: "center"
            }}  
          >
            Select Your Domain
          </Card.Header>

          <Card.Body className="py-4">
            <Form.Group>
              <Form.Label className="fw-semibold">
                Choose Domain
              </Form.Label>
              <Form.Select onChange={handleDomainChange} defaultValue="">
                <option value="">-- Select Domain --</option>

                <option value="it">IT</option>
                <option value="ece">ECE</option>
                <option value="eee">EEE</option>
                <option value="mec">MEC</option>

                <option value="civil">CIVIL</option>
                <option value="mba">MBA</option>
                <option value="mca">MCA</option>

                <option value="science">SCIENCE</option>
                <option value="arts">ARTS</option>
                <option value="law">LAW</option>
                <option value="medical">MEDICAL</option>
                <option value="cse">CSE</option>
              </Form.Select>
            </Form.Group>
          </Card.Body>
        </Card>
      </Container>
    </div>
     </>
  );
}

export default All;
