export const FETCH_POSTS = 'FETCH_POSTS';
export const ADD_POST = 'ADD_POST';
export const UPDATE_POST = 'UPDATE_POST';
export const DELETE_POST = 'DELETE_POST';
export const SET_LOADING = 'SET_LOADING';

const apiUrl = 'http://localhost:4000/posts';

export const fetchPosts = () => async (dispatch) => {
  dispatch({ type: SET_LOADING });
  try {
    const res = await fetch(apiUrl);
    const data = await res.json();
    dispatch({ type: FETCH_POSTS, payload: data });
  } catch (error) {
    console.error("Error fetching posts:", error);
  }
};

export const addPost = (post) => async (dispatch) => {
  try {
    const res = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(post)
    });
    const data = await res.json();
    dispatch({ type: ADD_POST, payload: data });
  } catch (error) {
    console.error("Error adding post:", error);
  }
};

export const updatePost = (post) => async (dispatch) => {
  try {
    const res = await fetch(`${apiUrl}/${post.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(post)
    });
    const data = await res.json();
    dispatch({ type: UPDATE_POST, payload: data });
  } catch (error) {
    console.error("Error updating post:", error);
  }
};

export const deletePost = (id) => async (dispatch) => {
  try {
    await fetch(`${apiUrl}/${id}`, {
      method: 'DELETE'
    });
    dispatch({ type: DELETE_POST, payload: id });
  } catch (error) {
    console.error("Error deleting post:", error);
  }
};
