import { useState } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import Inicio from "./Inicio.jsx";
import InicioRB from "./InicioRB.jsx";
import CardRB from "./CardRB.jsx";
import Card from "./Card.jsx";

export default function MenuVertical() {
  const [active, setActive] = useState("inicio");

  const renderContenido = () => {
    switch (active) {
      case "inicio":
        return <Inicio />;
      case "iniciorb":
        return <InicioRB />;
      case "card":
        return <Card />;
      case "card2":
        return <CardRB />;
      default:
        return <Inicio />;
    }
  };

  const contenido = renderContenido();

  const sidebarWidth = 180;

  return (
    <div style={{ minHeight: "100vh", background: "#f7f7f7" }}>
      <Navbar
        bg="dark"
        variant="dark"
        className="flex-column align-items-start px-3"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "100vh",
          width: sidebarWidth,
          zIndex: 10,
        }}
      >
        <Navbar.Brand>Menu</Navbar.Brand>

        <Nav className="flex-column w-100" activeKey={active} onSelect={(k) => k && setActive(k)}>
          <Nav.Link eventKey="inicio">Inicio</Nav.Link>
          <Nav.Link eventKey="iniciorb">InicioRB</Nav.Link>
          <Nav.Link eventKey="card">Card</Nav.Link>
          <Nav.Link eventKey="card2">Card 2</Nav.Link>
        </Nav>
      </Navbar>

      <Container
        fluid
        className="d-flex justify-content-center align-items-center"
        style={{
          minHeight: "100vh",
          marginLeft: sidebarWidth,
          padding: "2rem",
        }}
      >
        <div style={{ width: "100%", maxWidth: 900, display: "flex", justifyContent: "center" }}>
          <div style={{ width: "100%" }}>{contenido}</div>
        </div>
      </Container>
    </div>
  );
}   
