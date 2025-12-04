import React, { Fragment } from 'react';
import { Container, Navbar, Nav, Row, Col, Card, Button } from 'react-bootstrap';

export default function App() {
  return (
    <Fragment>
      <div className="App">

        {/* NAVBAR */}
        <Navbar expand="lg" bg="light" variant="light" className="mb-4">
          <Container>
            <Navbar.Brand href="#">My React Bootstrap App</Navbar.Brand>
            <Navbar.Toggle aria-controls="main-navbar" />
            <Navbar.Collapse id="main-navbar">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#features">Features</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container>

          {/* HEADING */}
          <header className="mb-4 text-center">
            <h1>Welcome to My App</h1>
            <p className="text-muted">This is a simple example using react-bootstrap</p>
          </header>

          {/* CARDS */}
          <Row xs={1} md={3} className="g-4">

            <Col>
              <Card>
                <Card.Body>
                  <Card.Title>Card One</Card.Title>
                  <Card.Text>
                    This is the first card. You can add any content here.
                  </Card.Text>
                  <Button variant="primary">Click</Button>
                </Card.Body>
              </Card>
            </Col>

            <Col>
              <Card>
                <Card.Body>
                  <Card.Title>Card Two</Card.Title>
                  <Card.Text>
                    This is the second card. Cards are very useful!
                  </Card.Text>
                  <Button variant="secondary">Learn more</Button>
                </Card.Body>
              </Card>
            </Col>

            <Col>
              <Card>
                <Card.Body>
                  <Card.Title>Card Three</Card.Title>
                  <Card.Text>
                    This is the third card. You can customize it easily.
                  </Card.Text>
                  <Button variant="success">Start</Button>
                </Card.Body>
              </Card>
            </Col>

          </Row>

        </Container>
      </div>
    </Fragment>
  );
}
