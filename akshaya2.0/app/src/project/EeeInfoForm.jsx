import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Form, Button, Card,Nav,Navbar } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

/* ================= STYLES ================= */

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

/* ================= INITIAL STATE ================= */

const initialFormData = {
  instituteName: "",
  registrationNumber: "",
  yearOfEstablishment: "",
  eeeCoursesOffered: "",
  trainingMode: "",
  courseDuration: "",
  batchStrength: "",
  electricalLabAvailable: "",
  powerLabAvailable: "",
  machinesLabAvailable: "",
  equipmentAvailable: "",
  numberOfFaculty: "",
  facultyQualification: "",
  specializationAreas: "",
};

function EeeInfoForm() {
  const [formData, setFormData] = useState(initialFormData);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("EEE Form Submitted:", formData);
  };

  const handleReset = () => {
    setFormData(initialFormData);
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
      {/* ================= DOMAIN SELECT ================= */}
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

      {/* ================= EEE FORM ================= */}
      <div style={{ backgroundColor: "#f4f6f9", minHeight: "100vh" }}>
        <Container className="py-4">
          <h2 className="text-center mb-4" style={{ color: "#006400" }}>
            EEE Training Institute Form
          </h2>

          <Form onSubmit={handleSubmit}>
            {/* ================= Institute Details ================= */}
            <div className="mb-4">
              <div style={sectionHeaderStyle}>Institute Details</div>
              <div style={sectionBodyStyle}>
                <Row className="mb-3">
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>Institute Name</Form.Label>
                      <Form.Control name="instituteName" onChange={handleChange} />
                    </Form.Group>
                  </Col>

                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>Registration Number</Form.Label>
                      <Form.Control name="registrationNumber" onChange={handleChange} />
                    </Form.Group>
                  </Col>

                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>Year of Establishment</Form.Label>
                      <Form.Control type="number" name="yearOfEstablishment" onChange={handleChange} />
                    </Form.Group>
                  </Col>
                </Row>
              </div>
            </div>

            {/* ================= EEE Training Details ================= */}
            <div className="mb-4">
              <div style={sectionHeaderStyle}>EEE Training Details</div>
              <div style={sectionBodyStyle}>
                <Row className="mb-3">
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>EEE Courses Offered</Form.Label>
                      <Form.Control
                        placeholder="Power Systems, Electrical Machines, Control Systems"
                        name="eeeCoursesOffered"
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>

                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>Training Mode</Form.Label>
                      <Form.Select name="trainingMode" onChange={handleChange}>
                        <option value="">Select</option>
                        <option>Offline</option>
                        <option>Online</option>
                        <option>Hybrid</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>Course Duration</Form.Label>
                      <Form.Control name="courseDuration" onChange={handleChange} />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>Batch Strength</Form.Label>
                      <Form.Control type="number" name="batchStrength" onChange={handleChange} />
                    </Form.Group>
                  </Col>
                </Row>
              </div>
            </div>

            {/* ================= Laboratory Facilities ================= */}
            <div className="mb-4">
              <div style={sectionHeaderStyle}>Laboratory Facilities</div>
              <div style={sectionBodyStyle}>
                <Row className="mb-3">
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>Electrical Lab Available</Form.Label>
                      <Form.Select name="electricalLabAvailable" onChange={handleChange}>
                        <option value="">Select</option>
                        <option>Yes</option>
                        <option>No</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>Power Systems Lab</Form.Label>
                      <Form.Select name="powerLabAvailable" onChange={handleChange}>
                        <option value="">Select</option>
                        <option>Yes</option>
                        <option>No</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>Machines Lab</Form.Label>
                      <Form.Select name="machinesLabAvailable" onChange={handleChange}>
                        <option value="">Select</option>
                        <option>Yes</option>
                        <option>No</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label>Equipment Available</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        placeholder="Transformers, Motors, Generators, Drives, etc."
                        name="equipmentAvailable"
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>
            </div>

            {/* ================= Faculty Details ================= */}
            <div className="mb-4">
              <div style={sectionHeaderStyle}>Faculty Details</div>
              <div style={sectionBodyStyle}>
                <Row className="mb-3">
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label>Number of Faculty</Form.Label>
                      <Form.Control type="number" name="numberOfFaculty" onChange={handleChange} />
                    </Form.Group>
                  </Col>

                  <Col md={8}>
                    <Form.Group>
                      <Form.Label>Faculty Qualification</Form.Label>
                      <Form.Control
                        placeholder="B.Tech, M.Tech, PhD"
                        name="facultyQualification"
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={12}>
                    <Form.Group>
                      <Form.Label>Specialization Areas</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        placeholder="Power Electronics, Drives, Renewable Energy"
                        name="specializationAreas"
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>
            </div>

            {/* ================= Buttons ================= */}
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

export default EeeInfoForm;
