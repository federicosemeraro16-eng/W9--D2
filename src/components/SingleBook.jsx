import { Card, Modal,Button } from "react-bootstrap";
import { Component } from "react";
import CommentArea from "./CommentArea";

class SingleBook extends Component {
  state = {
    isSelected: false,
  };

  selectCard = () => {
    this.setState({ isSelected: true });
  };

  closeModal = () => {
    this.setState({ isSelected: false });
  };

  render() {
    return (
      <>
        <Card onClick={this.selectCard} className="book-card h-100">
          <Card.Img variant="top" src={this.props.book.img} />
          <Card.Body className="d-flex flex-column">
            <Card.Title>{this.props.book.title}</Card.Title>
            <Card.Text className="mt-auto">{this.props.book.price}€</Card.Text>
          </Card.Body>
        </Card>

        <Modal show={this.state.isSelected} onHide={this.closeModal}>
          <Modal.Header closeButton>
            <Modal.Title>Recensioni · {this.props.book.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <CommentArea asinId={this.props.book.asin} />
          </Modal.Body>
        </Modal>
      </>
    );
  }
}

export default SingleBook