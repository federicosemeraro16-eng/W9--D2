import { Component } from "react";
import fantasy from "../data/fantasy.json"
import { Button, ButtonGroup, Container, Row, Col, Form } from "react-bootstrap";
import './GridBooks.css'
import SingleBook from "./SingleBook";

class GridBooks extends Component {
  // si mette cosi perché la ricerca parte da un campo vuoto
  state = { books: fantasy, query: '', filterOption: '' }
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
    const filteredBooks = this.state.books.filter((book) => {

      const matchTitle = book.title.trim().toLocaleLowerCase().includes(this.state.query.trim().toLowerCase());

      let matchPrice = true;

      if(this.state.filterOption ==='low'){
        matchPrice = book.price <10
      }else if(this.state.filterOption ==='midd'){
        matchPrice = book.price >= 10 && book.price <= 20
      }else if(this.state.filterOption ==='high'){
        matchPrice = book.price >20
      }
      return matchTitle && matchPrice
  })







      const options = [{ id: 1, value: '', text: 'Tutti' }, { id: 2, value: 'low', text: 'Sotto i 10€' }, { id: 3, value: 'midd', text: 'Tra 10€ e 20€' }, { id: 4, value: 'high', text: 'Sopra i 20€' }]
      return (
        <Container as='main' className="mt-4">
          <Row>
            <Col xs={8}>
              <Form.Control className='mb-2 w-75' value={this.state.query} onChange={(e) => this.setState({ query: e.target.value })} /></Col>
            <Col xs={4}>
              <Form.Select value={this.state.filterOption} onChange={(e) => this.setState({ filterOption: e.target.value })}>
                {options.map((option) => <option value={option.value} key={option.id}>{option.text}</option>)}
              </Form.Select>
            </Col>


          </Row>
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

