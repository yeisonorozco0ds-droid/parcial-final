import React from 'react';
import { connect } from 'react-redux';
import { getAllUserPosts } from '../../actions/index';
import CommentsPost from '../CommentsPost/CommentsPost';
import './UserPosts.css';

export class UserPosts extends React.Component {
  constructor(props) {
    super(props);
    this.state = { loading: true };
    this.mounted = false;
  }

  componentDidMount() {
    this.mounted = true;
    const userid = this.props.match.params.id;

    this.props.getAllUserPosts(userid)
      .then(() => this.mounted && this.setState({ loading: false }))
      .catch((err) => {
        console.error(err);
        if (this.mounted) this.setState({ loading: false });
      });
  }

  componentWillUnmount() {
    this.mounted = false;
  }

  render() {
    const userid = this.props.match.params.id;
    const { userPosts } = this.props;

    return (
      <div className="details">
        <h4 className="title">Posts del usuario {userid}</h4>

        {this.state.loading ? (
          <p>Cargando...</p>
        ) : (
          userPosts.map((post) => (
            <div className="post" key={post.id}>
              <h3>{post.id} - {post.title}</h3>
              <p>{post.body}</p>
              <CommentsPost id={post.id} />
            </div>
          ))
        )}
      </div>
    );
  }
}

export function mapStateToProps(state) {
  return {
    userPosts: state.userPosts,
  };
}

export function mapDispatchToProps(dispatch) {
  return {
    getAllUserPosts: (id) => dispatch(getAllUserPosts(id)),
  };
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(UserPosts);
