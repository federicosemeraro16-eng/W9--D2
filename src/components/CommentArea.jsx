import { Component } from "react";
import { Token, baseUrl } from "../../config/config.js";
import MyForm from "./MyForm.jsx";
import MyListGroup from "./MyListGroup.jsx";
import { Alert } from "react-bootstrap";


class CommentArea extends Component {
  state = {
    reviews: [],
    isLoading: false,
    error: null,
    success: false,
    // newReview: { comment: "", rate: "1" },
  };


  // questa serve sia a form che a listgroup
  loadReviews = async () => {


    if (!this.props.asinId) return;
    this.setState({ isLoading: true, error: null });
    try {
      const response = await fetch(`${baseUrl}/comments/${this.props.asinId}`, {
        headers: { Authorization: `Bearer ${Token}` },
      });
      if (!response.ok) throw new Error(`Errore: ${response.status}`);
      const data = await response.json();
      this.setState({ reviews: data });
    } catch (error) {
      this.setState({ error: error.message });
    } finally {
      this.setState({ isLoading: false });
    }


  }


  // Sia a form che e listgroup
  componentDidMount = async () => {

    this.loadReviews();
  }

  // sia a form che a listgroup
  componentDidUpdate = async (prevProps) => {
    if (prevProps.asinId !== this.props.asinId) {
      this.loadReviews();
    }
  }

  // questa serve a form

  //  handleChange = (e) => {
  //    const { name, value } = e.target;
  // //   this.setState({ newReview: { ...this.state.newReview, [name]: value } });
  //  };



  sendReview = async (newReview) => {

    // e.preventDefault();
    if (!this.props.asinId) {
      this.setState({ error: 'Seleziona un libro per scrivere la recensione' })
      return
    }
    this.setState({ error: null, success: false });
    try {
      const response = await fetch(`${baseUrl}/comments/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${Token}`,
        },
        body: JSON.stringify({ ...newReview, elementId: this.props.asinId }),
      });
      if (!response.ok) throw new Error(`Errore: ${response.status}`);
      const saved = await response.json();
      this.setState({
        reviews: [...this.state.reviews, saved],
        // newReview: { comment: "", rate: "1" },
        success: true,
      });
    } catch (error) {
      this.setState({ error: error.message });
    }
  };

  // questa serve a listgroup
  deleteReview = async (id) => {
    this.setState({ error: null });
    try {
      const response = await fetch(`${baseUrl}/comments/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${Token}` },
      });
      if (!response.ok) throw new Error(`Errore: ${response.status}`);
      this.setState({ reviews: this.state.reviews.filter((r) => r._id !== id) });
    } catch (error) {
      this.setState({ error: error.message });
    }
  };

  render() {
    return (
      <>


        <MyForm sendReview={this.sendReview} />
        {this.state.success && <Alert variant="success" className="mt-3">Recensione inviata!</Alert>}
        {this.state.error && <Alert variant="warning" className="mt-3">Errore: {this.state.error}</Alert>}
        <MyListGroup deleteReview={this.deleteReview} reviews={this.state.reviews} isLoading={this.state.isLoading} />
        {/* 
        <Form onSubmit={this.sendReview}>
          <Form.Group className="mb-3">
            <Form.Label>Recensione</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              name="comment"
              placeholder="Inserisci qui il testo"
              value={this.state.newReview.comment}
              onChange={this.handleChange}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Valutazione</Form.Label>
            <Form.Select name="rate" value={this.state.newReview.rate} onChange={this.handleChange}>
              {["1", "2", "3", "4", "5"].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </Form.Select>
          </Form.Group>
          <Button type="submit" variant="primary">Invia</Button>

        </Form>


        {this.state.success && <Alert variant="success" className="mt-3">Recensione inviata!</Alert>}
        {this.state.error && <Alert variant="warning" className="mt-3">Errore: {this.state.error}</Alert>} */}


        {/* io distribuirei cosi le funzioni : loadreviews sul padre  */}
        {/* <h6 className="mt-4">Recensioni</h6>
        {this.state.isLoading && <Spinner animation="border" size="sm" />}
        <ListGroup>
          {this.state.reviews.map((review) => (
            <ListGroup.Item key={review._id} className="d-flex align-items-center gap-2">
              <Badge bg="warning" text="dark">{review.rate}</Badge>
              <span className="flex-grow-1">{review.comment}</span>
              <Button variant="outline-danger" size="sm" onClick={() => this.deleteReview(review._id)}>
                Elimina
              </Button>
            </ListGroup.Item>
          ))}
        </ListGroup> */}
      </>
    );
  }
}

export default CommentArea;