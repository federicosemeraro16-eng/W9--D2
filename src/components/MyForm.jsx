import { Component } from "react";
import { Form, Button } from "react-bootstrap";



class MyForm extends Component {


  state = {
    newReview: { comment: "", rate: "1" },
  }
  // questa serve a form

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ newReview: { ...this.state.newReview, [name]: value } });
  };

  // questa serve a form


  render() {
    return (
      <>
        <Form onSubmit={(e) => { e.preventDefault(); this.props.sendReview(this.state.newReview); this.setState({ newReview: { comment: "", rate: "1" } }) }}>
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


        {/* {this.state.success && <Alert variant="success" className="mt-3">Recensione inviata!</Alert>}
        {this.state.error && <Alert variant="warning" className="mt-3">Errore: {this.state.error}</Alert>} */}


      </>
    )
  }
}


export default MyForm