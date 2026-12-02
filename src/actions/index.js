export const GET_ALL_POSTS = 'GET_ALL_POSTS';
export const GET_ALL_USERS = 'GET_ALL_USERS';
export const GET_ALL_USERS_POST = 'GET_ALL_USERS_POST';
export const GET_ALL_COMMENTS_POST = 'GET_ALL_COMMENTS_POST';

const API_URL = 'https://jsonplaceholder.typicode.com';

// Trae todos los usuarios del blog
export function getAllUsers() {
  return function (dispatch) {
    return fetch(`${API_URL}/users`)
      .then((response) => response.json())
      .then((json) => dispatch({ type: GET_ALL_USERS, payload: json }));
  };
}

// Trae los posts de un usuario en particular
export function getAllUserPosts(id) {
  return function (dispatch) {
    return fetch(`${API_URL}/posts?userId=${id}`)
      .then((response) => response.json())
      .then((json) => dispatch({ type: GET_ALL_USERS_POST, payload: json }));
  };
}

// Trae los comentarios de un post en particular
export function getAllCommentsPost(id) {
  return function (dispatch) {
    return fetch(`${API_URL}/comments?postId=${id}`)
      .then((response) => response.json())
      .then((json) => dispatch({ type: GET_ALL_COMMENTS_POST, payload: json }));
  };
}

// Trae todos los posts del blog
export function getAllPosts() {
  return function (dispatch) {
    return fetch(`${API_URL}/posts`)
      .then((response) => response.json())
      .then((json) => dispatch({ type: GET_ALL_POSTS, payload: json }));
  };
}
