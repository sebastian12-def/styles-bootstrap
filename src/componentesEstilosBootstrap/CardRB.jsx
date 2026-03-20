import { Container } from "react-bootstrap";
import { Button } from "react-bootstrap"
import { Card } from "react-bootstrap"
import hero from '../assets/hero.png'

export default function CardRB(){
    return(
         <Container className="d-flex justify-content-center">
            <Card style={{width: "18rem"}} className="text-center"> 
                <Card.Img variant="top" src={hero} />
                <Card.Body>
                    <Card.Title>Matanga</Card.Title>
                    <Card.Text>Matanga dijo la Changa</Card.Text>
                    <Button variant="dark" className="border border-2 border-light">Go watch</Button>
                </Card.Body>
            </Card>
        </Container>
    )
}
