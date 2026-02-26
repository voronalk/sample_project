import { useEffect, useState } from "react";
import {
  Badge,
  Button,
  Card,
  Col,
  Container,
  ProgressBar,
  Row,
} from "react-bootstrap";
import { Link, useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";
import axiosInstance from "../../api/client";
import LessonCard from "../ui/LessonCard";

const CourseDetail = () => {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axiosInstance(`/courses/${courseId}/lessons`)
      .then((res) => {
        setCourse(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [courseId]);

  if (!course) {
    return (
      <Container className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <h1 className="h2 mb-4">Course not found</h1>
          <Link to="/courses">
            <Button>Back to Courses</Button>
          </Link>
        </div>
      </Container>
    );
  }

  const { lessons, info } = course;
  const isEnrolled = !!info;
  const isCompleted = info?.isCompleted || false;
  const percentage = info?.percentage || 0;

  const handleEnroll = async () => {
    toast(`You are now enrolled in ${course.title}. Start learning!`, {
      type: "success",
    });

    await axiosInstance.post(`/courses/${courseId}/start`);

    navigate(`/courses/${course.id}/lessons/0`);
  };

  const getNextLesson = () => {
    if (!isEnrolled) return 0;

    // Find the first incomplete lesson
    return course.progress.currentLessonIndex;
  };

  const nextLessonIndex = getNextLesson();

  const getLevelVariant = (level) => {
    switch (level) {
      case "Beginner":
        return "success";
      case "Intermediate":
        return "warning";
      case "Advanced":
        return "danger";
      default:
        return "secondary";
    }
  };
  console.log({ nextLessonIndex });

  return (
    <Container className="py-4">
      {/* Course Header */}
      <div className="mb-4">
        <div className="d-flex align-items-start justify-content-between mb-4">
          <div className="d-flex align-items-center gap-4">
            <div className="display-1">{course.thumbnail}</div>
            <div>
              <h1 className="h2 fw-bold mb-2">{course.title}</h1>
              <div className="d-flex align-items-center gap-3">
                <Badge bg={getLevelVariant(course.level)}>{course.level}</Badge>
                <span className="text-muted">⏱️ {course.duration}</span>
                <span className="text-muted">
                  📖 {course.lessons.length} lessons
                </span>
              </div>
            </div>
          </div>
        </div>

        <p className="lead text-muted mb-4">{course.description}</p>

        {/* Action Buttons */}
        <div className="d-flex gap-3">
          {isEnrolled ? (
            <Link
              to={`/courses/${course.id}/lessons/${
                isCompleted ? 0 : nextLessonIndex
              }`}
            >
              <Button size="lg">
                {isCompleted ? "Review Course" : "Continue Learning"}
              </Button>
            </Link>
          ) : (
            <Button size="lg" onClick={handleEnroll}>
              Start Course
            </Button>
          )}

          <Link to="/courses">
            <Button variant="outline-primary" size="lg">
              Back to Courses
            </Button>
          </Link>
        </div>
      </div>

      <Row className="g-4">
        {/* Course Content */}
        <Col lg={8}>
          <Card>
            <Card.Header>
              <Card.Title>Course Curriculum</Card.Title>
              <Card.Subtitle className="text-muted">
                {course.lessons.length} lessons • Complete them in order to
                unlock the next
              </Card.Subtitle>
            </Card.Header>

            <Card.Body className="d-flex flex-column gap-4">
              {course.lessons.map((lesson) => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  courseId={course.id}
                  isCompleted={
                    isEnrolled && nextLessonIndex > lesson.orderIndex
                  }
                  isNextLesson={
                    isEnrolled && nextLessonIndex === lesson.orderIndex
                  }
                  isAccessible={
                    isEnrolled && nextLessonIndex >= lesson.orderIndex
                  }
                />
              ))}
            </Card.Body>
          </Card>
        </Col>

        {/* Sidebar */}
        <Col lg={4}>
          <div className="d-flex flex-column gap-4">
            {/* Progress Card */}
            {isEnrolled && (
              <Card>
                <Card.Header>
                  <Card.Title className="d-flex align-items-center gap-2">
                    <span>📊</span>
                    <span>Your Progress</span>
                  </Card.Title>
                </Card.Header>

                <Card.Body className="d-flex flex-column gap-4">
                  <div>
                    <div className="d-flex justify-content-between small mb-2">
                      <span>Completion</span>
                      <span>{percentage}%</span>
                    </div>
                    <ProgressBar now={percentage} className="h-3" />
                  </div>

                  <Row className="text-center">
                    <Col>
                      <div className="h3 fw-bold text-success">
                        {course?.progress?.currentLessonIndex || 0}
                      </div>
                      <div className="small text-muted">Completed</div>
                    </Col>
                    <Col>
                      <div className="h3 fw-bold text-primary">
                        {course.lessons.length -
                          (course?.progress?.currentLessonIndex || 0)}
                      </div>
                      <div className="small text-muted">Remaining</div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            )}

            {/* Course Info */}
            <Card>
              <Card.Header>
                <Card.Title className="d-flex align-items-center gap-2">
                  <span>ℹ️</span>
                  <span>Course Information</span>
                </Card.Title>
              </Card.Header>

              <Card.Body className="d-flex flex-column gap-3">
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Duration:</span>
                  <span className="fw-medium">{course.duration}</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Level:</span>
                  <span className="fw-medium">{course.level}</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Lessons:</span>
                  <span className="fw-medium">{course.lessons.length}</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Format:</span>
                  <span className="fw-medium">Interactive</span>
                </div>
              </Card.Body>
            </Card>

            {/* What You'll Learn */}
            <Card>
              <Card.Header>
                <Card.Title className="d-flex align-items-center gap-2">
                  <span>🎯</span>
                  <span>What You'll Learn</span>
                </Card.Title>
              </Card.Header>

              <Card.Body>
                <ul className="list-unstyled d-flex flex-column gap-2">
                  {course.lessons.map((lesson) => (
                    <li
                      key={lesson.id}
                      className="d-flex align-items-start gap-2"
                    >
                      <span className="text-primary mt-1">✓</span>
                      <span className="small">{lesson.title}</span>
                    </li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default CourseDetail;
