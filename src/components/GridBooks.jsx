import { Component } from "react";
import fantasy from "../data/fantasy.json"
import { Button, ButtonGroup, Container, Row, Col, Form } from "react-bootstrap";
import './GridBooks.css'
import SingleBook from "./SingleBook";

class GridBooks extends Component {
  // si mette cosi perché la ricerca parte da un campo vuoto
  state = { books: fantasy, query: '' }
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
    const filteredBooks = this.state.books.filter((book) => book.title.trim().toLocaleLowerCase().includes(this.state.query.trim().toLowerCase()))
    return (
      <Container as='main' className="mt-4">
        <Form.Control className='mb-2 w-75' value={this.state.query} onChange={(e) => this.setState({ query: e.target.value })} />
        <ButtonGroup aria-label="Filter Books buttons">
          <Button onClick={() => { this.order('title') }} variant="outline-dark">Titolo</Button>
          <Button onClick={() => { this.order('asc') }} variant="outline-dark">Prezzo &uarr;</Button>
          <Button onClick={() => { this.order('desc') }} variant="outline-dark">Prezzo &darr;</Button>
        </ButtonGroup>
        <Row className="mt-3">
          {filteredBooks.map((book) => (
            <Col key={book.asin} xs={12} md={4} xl={3} className="mb-4">
              <SingleBook book={book} />
            </Col>
          ))}
        </Row>
      </Container>
    )
  }

}


export default GridBooks

