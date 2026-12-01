import { Component } from "react";
import { Container} from "react-bootstrap";


const actualYear = new Date().getFullYear()


class MyFooter extends Component{
  render(){
    return(
      <Container fluid as='footer' className="bg-dark text-center text-light py-2" data-bs-theme="dark">
        <p className="text-muted mb-0"><strong className="text-light">EPICODE</strong> - Copiright {actualYear}</p>
      </Container>
    )
  }
}

export default MyFooter