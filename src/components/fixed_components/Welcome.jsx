import { Component } from "react";
import { Container} from "react-bootstrap";

class Welcome extends Component{
  render() {
    return (
      <Container fluid as={"section"} className="hero bg-light mt-2 text-center py-4">
        <h1>Benvenuti in EpiBooks!</h1>
        <p>Il catalogo dei libri fantasy</p>
      </Container>
    )
  }
}

export default Welcome