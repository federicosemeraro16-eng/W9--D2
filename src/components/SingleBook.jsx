import { Card } from "react-bootstrap";
import { Component } from "react";


class SingleBook extends Component {
 

  render() {
    return (
      <>
        <Card onClick={()=>this.props.selectBook(this.props.book.asin)} className="book-card h-100">
          <Card.Img variant="top" src={this.props.book.img} />
          <Card.Body className="d-flex flex-column">
            <Card.Title>{this.props.book.title}</Card.Title>
            <Card.Text className="mt-auto">{this.props.book.price}€</Card.Text>
          </Card.Body>
        </Card>

      
      </>
    );
  }
}

export default SingleBook