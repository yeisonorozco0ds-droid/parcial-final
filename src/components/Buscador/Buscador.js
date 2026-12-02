import React, { Component } from "react";
import { connect } from "react-redux";
import { getAllPosts } from "../../actions/index";

import './Buscador.css';

export class Buscador extends Component {
  constructor(props) {
    super(props);
    // filtrados: null significa "sin filtro", se muestran todos los posts del store
    this.state = {
      filtrados: null,
      postsSearch: "",
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.viewAllPost = this.viewAllPost.bind(this);
  }

  componentDidMount() {
    this.props.getAllPosts();
  }

  handleChange(event) {
    this.setState({ postsSearch: event.target.value });
  }

  handleSubmit(event) {
    event.preventDefault();
    const busqueda = this.state.postsSearch.trim().toLowerCase();
    this.setState({
      filtrados: this.props.posts.filter((p) => p.title.toLowerCase().includes(busqueda)),
      postsSearch: "",
    });
  }

  viewAllPost() {
    this.setState({ filtrados: null });
  }

  render() {
    const { postsSearch, filtrados } = this.state;
    const lista = filtrados === null ? this.props.posts : filtrados;

    return (
      <div className="details">
        <h2>Buscador</h2>
        <form className="form-container" onSubmit={this.handleSubmit}>
          <div>
            <label className="label" htmlFor="title">Posts: </label>
            <input
              type="text"
              id="title"
              autoComplete="off"
              value={postsSearch}
              onChange={this.handleChange}
            />
          </div>
          <button type="submit">BUSCAR</button>
        </form>

        <button className="btn2" onClick={this.viewAllPost}>VER TODOS</button>

        <div className="details">
          <h4 className="title">Posts</h4>
          <div className="card">
            {lista.length === 0 ? (
              <p>No hay posts para mostrar.</p>
            ) : (
              lista.map((post) => (
                <div className="post" key={post.id}>
                  <h3>{post.id} - {post.title}</h3>
                  <p>{post.body}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }
}

export function mapStateToProps(state) {
  return {
    posts: state.posts,
  };
}

export function mapDispatchToProps(dispatch) {
  return {
    getAllPosts: () => dispatch(getAllPosts()),
  };
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(Buscador);
