import { useEffect, useState } from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router";
import axiosInstance from "../../api/client";
import CourseCard from "../ui/CourseCard";

const Dashboard = () => {
  const [dashboardInfo, setDashboardInfo] = useState(null);

  useEffect(() => {
    axiosInstance.get("/progress/dashboard").then((res) => {
      setDashboardInfo(res.data);
    });
  }, []);

  useEffect(() => {
    console.log("dashboardInfo", dashboardInfo);
  });

  console.log({ dashboardInfo });

  if (!dashboardInfo) {
    return <div>Loading...</div>;
  }

  const { enrolledCourses, overallProgress, totalCompletedLessons } =
    dashboardInfo;

  console.log({ dashboardInfo, enrolledCourses });
  return (
    <Container className="py-4">
      <div className="mb-4">
        <h1 className="h2 fw-bold">Your Learning Dashboard</h1>
        <p className="text-muted">
          Track your progress and continue your learning journey
        </p>
      </div>

      {/* Stats Overview */}
      <Row className="g-4 mb-4">
        <Col md={4}>
          <Card>
            <Card.Header className="pb-2">
              <Card.Title className="h5 mb-0">Enrolled Courses</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className="h2 fw-bold text-primary">
                {enrolledCourses.length}
              </div>
              <p className="small text-muted mb-0">
                {enrolledCourses.length === 0
                  ? "Start your first course!"
                  : "Keep learning!"}
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card>
            <Card.Header className="pb-2">
              <Card.Title className="h5 mb-0">Overall Progress</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className="h2 fw-bold text-success">{overallProgress}%</div>
              <p className="small text-muted mb-0">
                Average across all courses
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card>
            <Card.Header className="pb-2">
              <Card.Title className="h5 mb-0">Completed Lessons</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className="h2 fw-bold text-primary">
                {totalCompletedLessons}
              </div>
              <p className="small text-muted mb-0">Total lessons completed</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Current Courses */}
      {enrolledCourses.length > 0 ? (
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="h3 fw-semibold mb-0">Your Courses</h2>
            <Link to="/courses">
              <Button variant="outline-primary">Browse All Courses</Button>
            </Link>
          </div>

          <Row className="g-4">
            {enrolledCourses.map((course) => (
              <Col key={course.id} md={6} lg={4}>
                <CourseCard course={course} showProgress={true} />
              </Col>
            ))}
          </Row>
        </div>
      ) : (
        <Card className="text-center py-5 mb-4">
          <Card.Header className="border-0">
            <div className="display-1 mb-3">📚</div>
            <Card.Title className="h3">Start Your Learning Journey</Card.Title>
            <p className="lead text-muted">
              You haven't enrolled in any courses yet. Explore our catalog to
              begin!
            </p>
          </Card.Header>
          <Card.Body>
            <Link to="/courses">
              <Button size="lg">Explore Courses</Button>
            </Link>
          </Card.Body>
        </Card>
      )}

      {/* Quick Actions */}
      <Row className="g-4">
        <Col md={6}>
          <Card>
            <Card.Header>
              <div className="d-flex align-items-center gap-2">
                <span>🎯</span>
                <span>Continue Learning</span>
              </div>
              <p className="text-muted small mb-0">
                Pick up where you left off
              </p>
            </Card.Header>
            <Card.Body>
              {enrolledCourses.length > 0 ? (
                <div className="d-flex flex-column gap-2">
                  {enrolledCourses.slice(0, 3).map((course) => {
                    return (
                      <Link
                        key={course.id}
                        to={`/courses/${course.id}/lessons/${course.nextLessonIndex}`}
                        className="text-decoration-none"
                      >
                        <div className="p-3 border rounded hover-bg-light">
                          <div className="d-flex align-items-center justify-content-between">
                            <div>
                              <p className="fw-medium mb-1">{course.title}</p>
                              <p className="small text-muted mb-0">
                                {course.nextLessonTitle}
                              </p>
                            </div>
                            <span className="fs-4">{course.thumbnail}</span>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <p className="text-muted mb-0">
                  No courses in progress. Start a new course to see your recent
                  lessons here.
                </p>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card>
            <Card.Header>
              <div className="d-flex align-items-center gap-2">
                <span>🔥</span>
                <span>Popular Courses</span>
              </div>
              <p className="text-muted small mb-0">
                Trending courses you might like
              </p>
            </Card.Header>
            <Card.Body>
              <div className="d-flex flex-column gap-2">
                {enrolledCourses.slice(0, 3).map((course) => (
                  <Link
                    key={course.id}
                    to={`/courses/${course.id}`}
                    className="text-decoration-none"
                  >
                    <div className="p-3 border rounded hover-bg-light">
                      <div className="d-flex align-items-center justify-content-between">
                        <div>
                          <p className="fw-medium mb-1">{course.title}</p>
                          <p className="small text-muted mb-0">
                            {course.level} • {course.duration}
                          </p>
                        </div>
                        <span className="fs-4">{course.thumbnail}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
