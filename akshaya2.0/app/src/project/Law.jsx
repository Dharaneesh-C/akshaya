import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Card, Form, Button,Nav,Navbar } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

/* ================= STYLES ================= */

const sectionHeaderStyle = {
  backgroundColor: "#0b5e00",
  color: "#fff",
  padding: "12px 20px",
  fontWeight: "600",
  borderTopLeftRadius: "6px",
  borderTopRightRadius: "6px",
};

const sectionCardStyle = {
  border: "1px solid #0b5e00",
  borderRadius: "6px",
  marginBottom: "40px",
};

const inputStyle = {
  height: "45px",
};

/* ================= COMPONENT ================= */

const Law = () => {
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
                    textAlign: "center",
                  }}
                >
                  Select Your Domain
                </Card.Header>
    
                <Card.Body className="py-4">
                  <Form.Group>
                    <Form.Label className="fw-semibold">Choose Domain</Form.Label>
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
    <div style={{ backgroundColor: "#f3f6f3" }}>
      <Container className="py-4 d-flex justify-content-center">
        {/* width wrapper same as IT / MBA */}
        <div style={{ width: "100%" }}>
          <h2
            className="text-center mb-4"
            style={{ color: "#0b5e00", fontWeight: "700" }}
          >
            LAW TRAINING INSTITUTE
          </h2>

          {/* ================= Institute Details ================= */}
          <Card style={sectionCardStyle}>
            <div style={sectionHeaderStyle}>Institute Details</div>
            <Card.Body>
              <Form>
                <Row className="g-3 justify-content-center">
                  <Col md={4}><Form.Control style={inputStyle} placeholder="Institute Name" /></Col>
                  <Col md={4}><Form.Control style={inputStyle} placeholder="Registration Number" /></Col>
                  <Col md={4}><Form.Control style={inputStyle} placeholder="Year of Establishment" /></Col>
                  <Col md={4}><Form.Control style={inputStyle} placeholder="Address" /></Col>
                  <Col md={4}><Form.Control style={inputStyle} placeholder="District / City" /></Col>
                  <Col md={4}><Form.Control style={inputStyle} placeholder="Contact Number" /></Col>
                  <Col md={4}><Form.Control style={inputStyle} placeholder="Email ID" /></Col>
                </Row>
              </Form>
            </Card.Body>
          </Card>

          {/* ================= Law Training Details ================= */}
          <Card style={sectionCardStyle}>
            <div style={sectionHeaderStyle}>Law Training Details</div>
            <Card.Body>
              <Row className="g-3 justify-content-center">
                <Col md={4}>
                  <Form.Select style={inputStyle}>
                    <option>Law Courses Offered</option>
                    <option>LLB</option>
                    <option>LLM</option>
                    <option>Corporate Law</option>
                    <option>Criminal Law</option>
                    <option>Cyber Law</option>
                    <option>IPR</option>
                    <option>Constitutional Law</option>
                  </Form.Select>
                </Col>

                <Col md={4}>
                  <Form.Select style={inputStyle}>
                    <option>Training Mode</option>
                    <option>Offline</option>
                    <option>Online</option>
                    <option>Hybrid</option>
                  </Form.Select>
                </Col>

                <Col md={4}><Form.Control style={inputStyle} placeholder="Course Duration" /></Col>
                <Col md={4}><Form.Control style={inputStyle} placeholder="Batch Strength" /></Col>
              </Row>
            </Card.Body>
          </Card>

          {/* ================= Infrastructure & Resources ================= */}
          <Card style={sectionCardStyle}>
            <div style={sectionHeaderStyle}>Infrastructure & Resources</div>
            <Card.Body>
              <Row className="g-3 justify-content-center">
                <Col md={4}>
                  <Form.Select style={inputStyle}>
                    <option>Moot Court Facility</option>
                    <option>Yes</option>
                    <option>No</option>
                  </Form.Select>
                </Col>

                <Col md={4}>
                  <Form.Select style={inputStyle}>
                    <option>Legal Library</option>
                    <option>Yes</option>
                    <option>No</option>
                  </Form.Select>
                </Col>

                <Col md={4}>
                  <Form.Select style={inputStyle}>
                    <option>Online Legal Database</option>
                    <option>Manupatra</option>
                    <option>SCC Online</option>
                    <option>Westlaw</option>
                  </Form.Select>
                </Col>

                <Col md={4}>
                  <Form.Select style={inputStyle}>
                    <option>Classroom Type</option>
                    <option>Smart Classroom</option>
                    <option>Traditional</option>
                  </Form.Select>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* ================= Faculty Details ================= */}
          <Card style={sectionCardStyle}>
            <div style={sectionHeaderStyle}>Faculty Details</div>
            <Card.Body>
              <Row className="g-3 justify-content-center">
                <Col md={4}><Form.Control style={inputStyle} placeholder="Number of Law Faculty" /></Col>
                <Col md={4}>
                  <Form.Select style={inputStyle}>
                    <option>Faculty Qualification</option>
                    <option>LLB</option>
                    <option>LLM</option>
                    <option>PhD</option>
                  </Form.Select>
                </Col>
                <Col md={4}><Form.Control style={inputStyle} placeholder="Industry / Court Experience (Years)" /></Col>
                <Col md={4}>
                  <Form.Select style={inputStyle}>
                    <option>Specialization</option>
                    <option>Corporate</option>
                    <option>Criminal</option>
                    <option>Constitutional</option>
                    <option>Cyber</option>
                    <option>IPR</option>
                  </Form.Select>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* ================= Internship & Certification ================= */}
          <Card style={sectionCardStyle}>
            <div style={sectionHeaderStyle}>Internship & Certification</div>
            <Card.Body>
              <Row className="g-3 justify-content-center">
                <Col md={4}>
                  <Form.Select style={inputStyle}>
                    <option>Internship Available</option>
                    <option>Yes</option>
                    <option>No</option>
                  </Form.Select>
                </Col>

                <Col md={4}>
                  <Form.Control style={inputStyle} placeholder="Internship Partners" />
                </Col>

                <Col md={4}>
                  <Form.Select style={inputStyle}>
                    <option>Certification Provided</option>
                    <option>Yes</option>
                    <option>No</option>
                  </Form.Select>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* ================= Submit ================= */}
          <div className="text-center mt-4">
            <Button
              style={{
                backgroundColor: "#0b5e00",
                border: "none",
                padding: "10px 40px",
              }}
            >
              Submit
            </Button>
          </div>
        </div>
      </Container>
    </div>
    </>
  );
};

export default Law;
