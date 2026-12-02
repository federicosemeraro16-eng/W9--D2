import { Card } from "react-bootstrap";

const SingleBook = ({ book }) => {
  return (
    <Card className="book-card h-100">
      <Card.Img variant="top" src={book.img} />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{book.title}</Card.Title>
        <Card.Text className="mt-auto">{book.price}€</Card.Text>
      </Card.Body>
    </Card>
  );
};

export default SingleBook;