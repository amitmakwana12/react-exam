export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGIN_FAIL = 'LOGIN_FAIL';
export const LOGOUT = 'LOGOUT';
export const SET_AUTH_LOADING = 'SET_AUTH_LOADING';
export const REGISTER_SUCCESS = 'REGISTER_SUCCESS';
export const REGISTER_FAIL = 'REGISTER_FAIL';

const apiUrl = 'http://localhost:4000/users';

export const register = (userData) => async (dispatch) => {
  dispatch({ type: SET_AUTH_LOADING });
  try {
    // Check if user already exists
    const checkRes = await fetch(`${apiUrl}?username=${userData.username}`);
    const checkData = await checkRes.json();
    
    if (checkData.length > 0) {
      dispatch({ type: REGISTER_FAIL, payload: 'Username already exists' });
      return;
    }

    const res = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    const data = await res.json();
    dispatch({ type: REGISTER_SUCCESS });
    // Automatically log in after registration
    dispatch({ type: LOGIN_SUCCESS, payload: data });
    localStorage.setItem('user', JSON.stringify(data));
  } catch (error) {
    console.error("Error registering:", error);
    dispatch({ type: REGISTER_FAIL, payload: 'Server error' });
  }
};

export const login = (username, password) => async (dispatch) => {
  dispatch({ type: SET_AUTH_LOADING });
  try {
    const res = await fetch(`${apiUrl}`);
    const users = await res.json();
    
    // Find user manually to avoid potential issues with JSON Server query filtering
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
      dispatch({ type: LOGIN_SUCCESS, payload: user });
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      dispatch({ type: LOGIN_FAIL, payload: 'Invalid username or password' });
    }
  } catch (error) {
    console.error("Error logging in:", error);
    dispatch({ type: LOGIN_FAIL, payload: 'Server error. Please try again later.' });
  }
};

export const logout = () => (dispatch) => {
  localStorage.removeItem('user');
  dispatch({ type: LOGOUT });
};

export const checkAuth = () => (dispatch) => {
  const user = localStorage.getItem('user');
  if (user) {
    dispatch({ type: LOGIN_SUCCESS, payload: JSON.parse(user) });
  }
};
