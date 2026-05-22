import React from 'react';
import { useSelector } from 'react-redux';
import { Container, Card, ListGroup, Row, Col } from 'react-bootstrap';

const Profile = () => {
  const { user } = useSelector(state => state.auth);
  const { posts } = useSelector(state => state.posts);

  if (!user) return <Container className="mt-5"><p>Please log in to view your profile.</p></Container>;

  const userPosts = posts.filter(post => post.author === user.username);

  return (
    <Container className="mt-5">
      <Row>
        <Col md={4}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <div className="mb-3">
                <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px', fontSize: '2rem' }}>
                  {user.username.charAt(0).toUpperCase()}
                </div>
              </div>
              <Card.Title>{user.username}</Card.Title>
              <Card.Text className="text-muted">
                Member since {new Date(user.joinedDate || Date.now()).toLocaleDateString()}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={8}>
          <h3>My Posts ({userPosts.length})</h3>
          {userPosts.length === 0 ? (
            <p>You haven't written any posts yet.</p>
          ) : (
            <ListGroup variant="flush" className="shadow-sm">
              {userPosts.map(post => (
                <ListGroup.Item key={post.id} className="d-flex justify-content-between align-items-center">
                  <div>
                    <h5 className="mb-1">{post.title}</h5>
                    <small className="text-muted">{new Date(post.date).toLocaleDateString()} | {post.category}</small>
                  </div>
                  <span className="badge bg-secondary rounded-pill">{post.views || 0} views</span>
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;
