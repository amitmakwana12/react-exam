import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../redux/actions/postActions';
import { Container, Row, Col, Card, Button, Form, Spinner, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const PostList = () => {
  const dispatch = useDispatch();
  const { posts, loading } = useSelector((state) => state.posts);
  
  const [filterCategory, setFilterCategory] = useState('');
  const [sortBy, setSortBy] = useState('date'); // 'date' or 'views'

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const categories = [...new Set(posts.map(post => post.category))];

  let displayedPosts = [...posts];

  if (filterCategory) {
    displayedPosts = displayedPosts.filter(post => post.category === filterCategory);
  }
  
  displayedPosts.sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(b.date) - new Date(a.date);
    } else {
      return (b.views || 0) - (a.views || 0);
    }
  });

  return (
    <Container>
      <Row className="mb-4">
        <Col md={6}>
          <Form.Select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            <option value="">All Categories</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </Form.Select>
        </Col>
        <Col md={6}>
          <Form.Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="date">Sort by Date</option>
            <option value="views">Sort by Popularity (Views)</option>
          </Form.Select>
        </Col>
      </Row>

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      ) : (
        <Row>
          {displayedPosts.map((post) => (
            <Col md={4} key={post.id} className="mb-4">
              <Card className="h-100 shadow-sm border-0">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <Badge bg="info" className="text-dark">
                      {post.category}
                    </Badge>
                    <small className="text-muted">{post.views || 0} views</small>
                  </div>
                  <Card.Title className="h5 mb-3">{post.title}</Card.Title>
                  <Card.Subtitle className="mb-3 text-muted" style={{ fontSize: '0.9rem' }}>
                    Published on {new Date(post.date).toLocaleDateString()}
                  </Card.Subtitle>
                  <Card.Text className="text-secondary">
                    {post.content.substring(0, 120)}...
                  </Card.Text>
                </Card.Body>
                <Card.Footer className="bg-white border-0 pb-3">
                  <Button as={Link} to={`/posts/${post.id}`} variant="outline-primary" className="w-100">
                    Read Full Post
                  </Button>
                </Card.Footer>
              </Card>
            </Col>
          ))}
          {displayedPosts.length === 0 && (
            <Col><p className="text-center">No posts found.</p></Col>
          )}
        </Row>
      )}
    </Container>
  );
};

export default PostList;
