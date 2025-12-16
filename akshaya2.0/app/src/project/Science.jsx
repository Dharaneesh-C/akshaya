import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Form, Button, Card,Nav,Navbar } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const sectionHeaderStyle = {
  backgroundColor: "#006400",
  color: "#ffffff",
  padding: "10px 20px",
  fontWeight: "600",
  borderTopLeftRadius: "6px",
  borderTopRightRadius: "6px",
};

const sectionBodyStyle = {
  backgroundColor: "#ffffff",
  padding: "20px",
  border: "1px solid #ccc",
  borderTop: "none",
};

const initialFormData = {
  instituteName: "",
  registrationNumber: "",
  yearOfEstablishment: "",
  scienceCoursesOffered: "",
  trainingMode: "",
  courseDuration: "",
  batchStrength: "",
  physicsLab: "",
  chemistryLab: "",
  biologyLab: "",
  numberOfFaculty: "",
  facultyQualification: "",
  specialization: "",
};

function Science() {
  const [formData, setFormData] = useState(initialFormData);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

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
      {/* DOMAIN SELECT */}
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

      {/* SCIENCE FORM */}
      <div style={{ backgroundColor: "#f4f6f9", minHeight: "100vh" }}>
        <Container>
          <h2 className="text-center mb-4" style={{ color: "#006400" }}>
            Science Institute Form
          </h2>

          <Form>
            <div className="mb-4">
              <div style={sectionHeaderStyle}>Institute Details</div>
              <div style={sectionBodyStyle}>
                <Row>
                  <Col md={4}><Form.Label>Institute Name</Form.Label><Form.Control name="instituteName" onChange={handleChange} /></Col>
                  <Col md={4}><Form.Label>Registration Number</Form.Label><Form.Control name="registrationNumber" onChange={handleChange} /></Col>
                  <Col md={4}><Form.Label>Year of Establishment</Form.Label><Form.Control type="number" name="yearOfEstablishment" onChange={handleChange} /></Col>
                </Row>
              </div>
            </div>

            <div className="mb-4">
              <div style={sectionHeaderStyle}>Science Training Details</div>
              <div style={sectionBodyStyle}>
                <Row>
                  <Col md={4}><Form.Label>Science Courses Offered</Form.Label><Form.Control placeholder="Physics, Chemistry, Biology" name="scienceCoursesOffered" onChange={handleChange} /></Col>
                  <Col md={4}><Form.Label>Training Mode</Form.Label><Form.Select name="trainingMode" onChange={handleChange}><option>Offline</option><option>Online</option></Form.Select></Col>
                  <Col md={4}><Form.Label>Course Duration</Form.Label><Form.Control name="courseDuration" onChange={handleChange} /></Col>
                </Row>
              </div>
            </div>

            <div className="mb-4">
              <div style={sectionHeaderStyle}>Laboratory Facilities</div>
              <div style={sectionBodyStyle}>
                <Row>
                  <Col md={4}><Form.Label>Physics Lab</Form.Label><Form.Select name="physicsLab" onChange={handleChange}><option>Yes</option><option>No</option></Form.Select></Col>
                  <Col md={4}><Form.Label>Chemistry Lab</Form.Label><Form.Select name="chemistryLab" onChange={handleChange}><option>Yes</option><option>No</option></Form.Select></Col>
                  <Col md={4}><Form.Label>Biology Lab</Form.Label><Form.Select name="biologyLab" onChange={handleChange}><option>Yes</option><option>No</option></Form.Select></Col>
                </Row>
              </div>
            </div>

            <div className="mb-4">
              <div style={sectionHeaderStyle}>Faculty Details</div>
              <div style={sectionBodyStyle}>
                <Row>
                  <Col md={4}><Form.Label>Number of Faculty</Form.Label><Form.Control name="numberOfFaculty" onChange={handleChange} /></Col>
                  <Col md={8}><Form.Label>Specialization</Form.Label><Form.Control placeholder="Physics / Chemistry / Biology" name="specialization" onChange={handleChange} /></Col>
                </Row>
              </div>
            </div>

            <div className="text-center">
              <Button style={{ backgroundColor: "#006400" }}>Save Details</Button>
            </div>
          </Form>
        </Container>
      </div>
    </>
  );
}

export default Science;
