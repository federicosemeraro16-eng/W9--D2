import { Component } from "react";
import { ListGroup, Badge, Spinner,Button } from "react-bootstrap";
// import { Token, baseUrl } from "../../config/config.js";

class MyListGroup extends Component{

    // deleteReview = async (id) => {
    //   this.setState({ error: null });
    //   try {
    //     const response = await fetch(`${baseUrl}/comments/${id}`, {
    //       method: "DELETE",
    //       headers: { Authorization: `Bearer ${Token}` },
    //     });
    //     if (!response.ok) throw new Error(`Errore: ${response.status}`);
    //     this.setState({ reviews: this.state.reviews.filter((r) => r._id !== id) });
    //   } catch (error) {
    //     this.setState({ error: error.message });
    //   }
    // };
  
  render(){
    return(
      <>
       <h6 className="mt-4">Recensioni</h6>
        {this.props.isLoading && <Spinner animation="border" size="sm" />}
        <ListGroup>
          {this.props.reviews.map((review) => (
            <ListGroup.Item key={review._id} className="d-flex align-items-center gap-2">
              <Badge bg="warning" text="dark">{review.rate}</Badge>
              <span className="flex-grow-1">{review.comment}</span>
              <Button variant="outline-danger" size="sm" onClick={() => this.props.deleteReview(review._id)}>
                Elimina
              </Button>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </>
    )
  }
}

export default MyListGroup