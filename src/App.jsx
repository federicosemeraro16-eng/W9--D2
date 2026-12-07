
import { Component } from 'react';
import './App.css'
import MyFooter from './components/fixed_components/MyFooter';
import MyNavbar from './components/fixed_components/MyNavbar';
import Welcome from './components/fixed_components/Welcome';
import GridBooks from './components/GridBooks';
import CommentArea from './components/CommentArea';
import { Row,Container,Col} from 'react-bootstrap';



class App extends Component {

  state = {
    isSelected: null,
  };


  selectBook = (book) => {
    this.setState({ isSelected: book })
    console.log("selezionato:", book)
  }

  render() {
    return (
      <>
        <MyNavbar />
        <Welcome />
        <Container>
          <Row>
            <Col lg={8}>
              <GridBooks selectBook={this.selectBook} />
            </Col>
            <Col lg={4} className='mt-5'>
            <div className='sticky-top'>
            <CommentArea asinId={this.state.isSelected}/>
            </div>
            </Col>
          </Row>
        </Container>
        <MyFooter />

      </>
    )
  }
}

export default App
