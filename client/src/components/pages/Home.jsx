import React from "react";
import { useEffect, useState } from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router";
import axiosInstance from "../../api/client";
import CourseCard from "../ui/CourseCard";
import "./Home.css";

const Home = ({ user }) => {
  const [featuredCourses, setFeaturedCourses] = useState([]);

  useEffect(() => {
    axiosInstance("/courses")
      .then((res) => {
        setFeaturedCourses(res.data.slice(0, 3));
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="min-vh-100">
      {/* Hero Section */}
      <div className="hero-section">
        <Container className="py-5">
          <Row className="justify-content-center text-center">
            <Col lg={10}>
              <h1 className="display-4 fw-bold mb-4">
                Learn. Grow. <span className="text-primary">Succeed.</span>
              </h1>
              <p className="lead text-muted mb-5">
                Master new skills with interactive courses designed by experts.
                From web development to data science, start your journey today.
              </p>

              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                {user ? (
                  <>
                    <Link to="/dashboard">
                      <Button size="lg" className="px-4 py-2">
                        Go to Dashboard
                      </Button>
                    </Link>
                    <Link to="/courses">
                      <Button
                        size="lg"
                        variant="outline-primary"
                        className="px-4 py-2"
                      >
                        Browse Courses
                      </Button>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/signup">
                      <Button size="lg" className="px-4 py-2">
                        Start Learning for Free
                      </Button>
                    </Link>
                    <Link to="/login">
                      <Button
                        size="lg"
                        variant="outline-primary"
                        className="px-4 py-2"
                      >
                        Sign In
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Features Section */}
      <div className="py-5 bg-light">
        <Container>
          <div className="text-center mb-5">
            <h2 className="display-6 fw-bold mb-3">Why Choose LearnHub?</h2>
            <p className="lead text-muted">
              Everything you need to master new skills effectively
            </p>
          </div>

          <Row className="g-4">
            <Col md={4}>
              <Card className="feature-card h-100">
                <Card.Body>
                  <div className="emoji-large">🎯</div>
                  <Card.Title>Interactive Learning</Card.Title>
                  <Card.Text>
                    Hands-on lessons with quizzes and practical exercises
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="feature-card h-100">
                <Card.Body>
                  <div className="emoji-large">📊</div>
                  <Card.Title>Track Progress</Card.Title>
                  <Card.Text>
                    Visual progress tracking and achievement system
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="feature-card h-100">
                <Card.Body>
                  <div className="emoji-large">🚀</div>
                  <Card.Title>Learn at Your Pace</Card.Title>
                  <Card.Text>
                    Flexible scheduling that fits your lifestyle
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Featured Courses */}
      <div className="py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="display-6 fw-bold mb-3">Featured Courses</h2>
            <p className="lead text-muted">
              Start with our most popular courses
            </p>
          </div>

          <Row className="g-4 mb-5">
            {featuredCourses.map((course) => (
              <Col md={4} key={course.id}>
                <CourseCard course={course} />
              </Col>
            ))}
          </Row>

          <div className="text-center">
            <Link to="/courses">
              <Button size="lg" variant="outline-primary">
                View All Courses
              </Button>
            </Link>
          </div>
        </Container>
      </div>

      {/* Stats Section */}
      <div className="py-5 stats-section">
        <Container>
          <Row className="g-4 text-center">
            <Col md={3}>
              <div className="display-4 fw-bold mb-2">
                {featuredCourses.length}+
              </div>
              <div className="fs-5 opacity-90">Courses Available</div>
            </Col>
            <Col md={3}>
              <div className="display-4 fw-bold mb-2">1000+</div>
              <div className="fs-5 opacity-90">Students Learning</div>
            </Col>
            <Col md={3}>
              <div className="display-4 fw-bold mb-2">50+</div>
              <div className="fs-5 opacity-90">Expert Instructors</div>
            </Col>
            <Col md={3}>
              <div className="display-4 fw-bold mb-2">95%</div>
              <div className="fs-5 opacity-90">Completion Rate</div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* CTA Section */}
      {!user && (
        <div className="py-5">
          <Container>
            <Row className="justify-content-center">
              <Col lg={8} className="text-center">
                <h2 className="display-6 fw-bold mb-3">
                  Ready to Start Learning?
                </h2>
                <p className="lead text-muted mb-4">
                  Join thousands of learners and start your journey today. It's
                  free to get started!
                </p>

                <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                  <Link to="/signup">
                    <Button size="lg" className="px-4 py-2">
                      Create Free Account
                    </Button>
                  </Link>
                  <Link to="/courses">
                    <Button
                      size="lg"
                      variant="outline-primary"
                      className="px-4 py-2"
                    >
                      Explore Courses
                    </Button>
                  </Link>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      )}
    </div>
  );
};

export default Home;
