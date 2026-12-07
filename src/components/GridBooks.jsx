import { Component } from "react";
import fantasy from "../data/fantasy.json"
import { Button, ButtonGroup, Container, Row, Col, Form, FormLabel } from "react-bootstrap";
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
        matchPrice = book.price <=10;
      }else if(this.state.filterOption ==='midd'){
        matchPrice = book.price <= 15; 
      }else if(this.state.filterOption ==='high'){
        matchPrice = book.price <=20
      }
      return matchTitle && matchPrice
  })







      const options = [{ id: 1, value: '', text: 'Tutti' }, { id: 2, value: 'low', text: 'Fino a 10€' }, { id: 3, value: 'midd', text: 'Fino a 15€' }, { id: 4, value: 'high', text: 'Fino a 20€' }]
      return (
        <Container as='main' className="mt-4">
          <Row>
            <Col xs={8}>
            <FormLabel>Cerca un libro</FormLabel>
              <Form.Control className='mb-2 w-75' placeholder="Titolo..." value={this.state.query} onChange={(e) => this.setState({ query: e.target.value })} /></Col>
            <Col xs={4}>
            <FormLabel>Prezzo Massimo : </FormLabel>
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
          <p className="mt-2">{filteredBooks.length} Libri trovati</p>
          <Row className="mt-3">
            {filteredBooks.map((book) => (
              <Col key={book.asin} xs={12} md={4} xl={3} className="mb-4">
                <SingleBook book={book} selectBook ={this.props.selectBook}/>
              </Col>
            ))}
          </Row>
        </Container>
      )
    }

}


export default GridBooks

