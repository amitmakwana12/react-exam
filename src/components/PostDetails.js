import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchPosts, deletePost, updatePost } from '../redux/actions/postActions';
import { Container, Card, Button, Form } from 'react-bootstrap';

const PostDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { posts } = useSelector((state) => state.posts);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(null);

  useEffect(() => {
    if (posts.length === 0) {
      dispatch(fetchPosts());
    }
  }, [dispatch, posts.length]);

  const post = posts.find((p) => p.id === id);

  useEffect(() => {
    if (post) {
      setEditForm(post);
    }
  }, [post]);

  if (!post) {
    return <Container><p>Loading or Post not found...</p></Container>;
  }

  const isAuthor = isAuthenticated && user && user.username === post.author;

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      await dispatch(deletePost(id));
      navigate('/');
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await dispatch(updatePost(editForm));
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <Container style={{ maxWidth: '600px' }}>
        <h2>Edit Post</h2>
        <Form onSubmit={handleUpdate}>
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control 
              type="text" 
              value={editForm.title} 
              onChange={e => setEditForm({...editForm, title: e.target.value})} 
              required 
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Control 
              type="text" 
              value={editForm.category} 
              onChange={e => setEditForm({...editForm, category: e.target.value})} 
              required 
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Content</Form.Label>
            <Form.Control 
              as="textarea" 
              rows={5} 
              value={editForm.content} 
              onChange={e => setEditForm({...editForm, content: e.target.value})} 
              required 
            />
          </Form.Group>
          <Button variant="success" type="submit" className="me-2">Save</Button>
          <Button variant="secondary" onClick={() => setIsEditing(false)}>Cancel</Button>
        </Form>
      </Container>
    );
  }

  return (
    <Container style={{ maxWidth: '800px' }}>
      <Card>
        <Card.Body>
          <Card.Title className="display-4">{post.title}</Card.Title>
          <Card.Subtitle className="mb-4 text-muted">
            Published on {new Date(post.date).toLocaleDateString()} | Category: {post.category} | Views: {post.views || 0}
          </Card.Subtitle>
          <Card.Text style={{ whiteSpace: 'pre-wrap' }}>
            {post.content}
          </Card.Text>
          {isAuthor && (
            <div className="mt-4">
              <Button variant="warning" onClick={() => setIsEditing(true)} className="me-2">Edit</Button>
              <Button variant="danger" onClick={handleDelete}>Delete</Button>
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default PostDetails;
