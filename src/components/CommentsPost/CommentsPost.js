import React from 'react';
import { connect } from 'react-redux';
import { getAllCommentsPost } from '../../actions/index';

import './CommentsPost.css';

export class CommentsPost extends React.Component {
  constructor(props) {
    super(props);
    // Cada post pide sus propios comentarios. Como en el store hay un solo
    // array `commentsPost` (el último que llegó), guardamos aquí los de este post.
    this.state = { comments: [], loading: true };
    this.mounted = false;
  }

  // El id llega por props cuando se renderiza dentro de UserPosts,
  // o por la ruta cuando se abre como página propia.
  getPostId() {
    if (this.props.id !== undefined) return this.props.id;
    return this.props.match && this.props.match.params.id;
  }

  componentDidMount() {
    this.mounted = true;

    this.props.getAllCommentsPost(this.getPostId())
      .then((action) => {
        if (this.mounted) {
          this.setState({ comments: action.payload, loading: false });
        }
      })
      .catch((err) => {
        console.error(err);
        if (this.mounted) this.setState({ loading: false });
      });
  }

  componentWillUnmount() {
    this.mounted = false;
  }

  render() {
    const { comments, loading } = this.state;

    return (
      <div className="comments">
        <h5>Comentarios del Post {this.getPostId()}</h5>
        {loading ? (
          <p>Cargando comentarios...</p>
        ) : (
          comments.map((comment) => (
            <div className="comment" key={comment.id}>
              <strong>{comment.id} - {comment.name}</strong>
              <p>{comment.body}</p>
            </div>
          ))
        )}
      </div>
    );
  }
}

export function mapStateToProps(state) {
  return {
    commentsPost: state.commentsPost,
  };
}

export function mapDispatchToProps(dispatch) {
  return {
    getAllCommentsPost: (id) => dispatch(getAllCommentsPost(id)),
  };
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(CommentsPost);
