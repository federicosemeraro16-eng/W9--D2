import { Component } from "react";
import fantasy from "../data/fantasy.json"
import { Button, ButtonGroup, Container,Row,Col,Card} from "react-bootstrap";
import './GridBooks.css'

class GridBooks extends Component {

  state = { books: fantasy }

  order = (type) => {
    const booksToSort = [...this.state.books];
    if (type === 'asc') {
      this.setState(
        { books: booksToSort.sort((a, b) => a.price - b.price) })
    } else if (type === 'desc') {
      this.setState(
        { books: booksToSort.sort((a, b) => b.price - a.price) }
      )
    } else if (type === 'title') {
      this.setState(
        { books: booksToSort.sort((a, b) => a.title.localeCompare(b.title)) }
      )
    }
  }




  render() {
    return (
      <Container as='main'className="mt-4">
        <ButtonGroup aria-label="Filter Books buttons">
          <Button onClick={() => { this.order('title') }} variant="outline-dark">Titolo</Button>
          <Button onClick={() => { this.order('asc') }} variant="outline-dark">Prezzo &uarr;</Button>
          <Button onClick={() => { this.order('desc') }} variant="outline-dark">Prezzo &darr;</Button>
        </ButtonGroup>
        <Row className="mt-3">
          {this.state.books.map((book) => (
            <Col key={book.asin} s={12} md={4} xl={3} className="mb-4">
              <Card className="book-card h-100 gap-3">
                <Card.Img variant="top" src={book.img} />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>{book.title}</Card.Title>
                  <Card.Text className="mt-auto">
                    {book.price}€
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    )
  }

}


export default GridBooks

