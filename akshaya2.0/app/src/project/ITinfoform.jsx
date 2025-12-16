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
  textAlign: "left",
};

const sectionBodyStyle = {
  backgroundColor: "#ffffff",
  padding: "20px",
  borderBottomLeftRadius: "6px",
  borderBottomRightRadius: "6px",
  border: "1px solid #ccc",
  borderTop: "none",
};

// reuse this for reset
const initialFormData = {
  instituteName: "",
  registrationNumber: "",
  yearOfEstablishment: "",
  itCoursesOffered: "",
  trainingMode: "",
  courseDuration: "",
  batchStrength: "",
  computerLabAvailable: "",
  numberOfComputers: "",
  internetFacility: "",
  softwareTools: "",
  numberOfTrainers: "",
  trainerQualification: "",
  technologiesKnown: "",
};

function ITinfoform() {
  const [formData, setFormData] = useState(initialFormData);
  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted", formData);
  };

  const handleReset = () => {
    setFormData(initialFormData);
  };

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
      <div style={{ backgroundColor: "#f4f6f9", minHeight: "100vh" }}>
        <Container className="py-4">
          <h2 className="text-center mb-4" style={{ color: "#006400" }}>
            IT Institute Form
          </h2>

          <Form onSubmit={handleSubmit}>
            {/* ================== Institute Details ================== */}
            <div className="mb-4">
              <div style={sectionHeaderStyle}>Institute Details</div>
              <div style={sectionBodyStyle}>
                <Row className="mb-3">
                  <Col md={4}>
                    <Form.Group controlId="instituteName">
                      <Form.Label>Institute Name</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter institute name"
                        name="instituteName"
                        value={formData.instituteName}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group controlId="registrationNumber">
                      <Form.Label>Registration Number</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter registration number"
                        name="registrationNumber"
                        value={formData.registrationNumber}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group controlId="yearOfEstablishment">
                      <Form.Label>Year of Establishment</Form.Label>
                      <Form.Control
                        type="number"
                        placeholder="e.g. 2015"
                        name="yearOfEstablishment"
                        value={formData.yearOfEstablishment}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>
            </div>

            {/* ================== IT Training Details ================== */}
            <div className="mb-4">
              <div style={sectionHeaderStyle}>IT Training Details</div>
              <div style={sectionBodyStyle}>
                <Row className="mb-3">
                  <Col md={4}>
                    <Form.Group controlId="itCoursesOffered">
                      <Form.Label>IT Courses Offered</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Programming, Web, Data Science..."
                        name="itCoursesOffered"
                        value={formData.itCoursesOffered}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group controlId="trainingMode">
                      <Form.Label>Training Mode</Form.Label>
                      <Form.Select
                        name="trainingMode"
                        value={formData.trainingMode}
                        onChange={handleChange}
                      >
                        <option value="">Select</option>
                        <option value="Offline">Offline</option>
                        <option value="Online">Online</option>
                        <option value="Hybrid">Hybrid</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group controlId="courseDuration">
                      <Form.Label>Course Duration</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="e.g. 3 months"
                        name="courseDuration"
                        value={formData.courseDuration}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={4}>
                    <Form.Group controlId="batchStrength">
                      <Form.Label>Batch Strength</Form.Label>
                      <Form.Control
                        type="number"
                        placeholder="e.g. 30"
                        name="batchStrength"
                        value={formData.batchStrength}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>
            </div>

            {/* ================== IT Infrastructure ================== */}
            <div className="mb-4">
              <div style={sectionHeaderStyle}>IT Infrastructure</div>
              <div style={sectionBodyStyle}>
                <Row className="mb-3">
                  <Col md={4}>
                    <Form.Group controlId="computerLabAvailable">
                      <Form.Label>Computer Lab Available</Form.Label>
                      <Form.Select
                        name="computerLabAvailable"
                        value={formData.computerLabAvailable}
                        onChange={handleChange}
                      >
                        <option value="">Select</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group controlId="numberOfComputers">
                      <Form.Label>Number of Computers</Form.Label>
                      <Form.Control
                        type="number"
                        placeholder="e.g. 25"
                        name="numberOfComputers"
                        value={formData.numberOfComputers}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group controlId="internetFacility">
                      <Form.Label>Internet Facility</Form.Label>
                      <Form.Select
                        name="internetFacility"
                        value={formData.internetFacility}
                        onChange={handleChange}
                      >
                        <option value="">Select</option>
                        <option value="Available">Available</option>
                        <option value="Not Available">Not Available</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={12}>
                    <Form.Group controlId="softwareTools">
                      <Form.Label>Software / Tools Available</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        placeholder="List software, IDEs, tools, etc."
                        name="softwareTools"
                        value={formData.softwareTools}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>
            </div>

            {/* ================== Trainer Details ================== */}
            <div className="mb-4">
              <div style={sectionHeaderStyle}>Trainer Details</div>
              <div style={sectionBodyStyle}>
                <Row className="mb-3">
                  <Col md={4}>
                    <Form.Group controlId="numberOfTrainers">
                      <Form.Label>Number of IT Trainers</Form.Label>
                      <Form.Control
                        type="number"
                        placeholder="e.g. 5"
                        name="numberOfTrainers"
                        value={formData.numberOfTrainers}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={8}>
                    <Form.Group controlId="trainerQualification">
                      <Form.Label>Trainer Qualification</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="e.g. B.Tech, M.Tech, Certifications"
                        name="trainerQualification"
                        value={formData.trainerQualification}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={12}>
                    <Form.Group controlId="technologiesKnown">
                      <Form.Label>Technologies Known</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        placeholder="Java, Python, React, AWS, etc."
                        name="technologiesKnown"
                        value={formData.technologiesKnown}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>
            </div>

            {/* ================== Buttons ================== */}
            <div className="text-center mb-3">
              <Button
                type="submit"
                style={{
                  backgroundColor: "#006400",
                  borderColor: "#006400",
                  paddingInline: "40px",
                  borderRadius: "999px",
                  marginRight: "10px",
                }}
              >
                Save Details
              </Button>

              <Button
                type="button"
                variant="secondary"
                style={{
                  paddingInline: "40px",
                  borderRadius: "999px",
                }}
                onClick={handleReset}
              >
                Reset
              </Button>
            </div>
          </Form>
        </Container>
      </div>
    </>
  );
}

export default ITinfoform;
