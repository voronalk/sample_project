import { Badge, Button, Card, ProgressBar } from "react-bootstrap";
import { Link } from "react-router";
import "./CourseCard.css";

const CourseCard = ({ course, showProgress = false }) => {
  const { progress } = course;
  const isEnrolled = !!progress;
  const progressPercentage = progress?.percentage;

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

  return (
    <Card className="h-100 shadow-sm hover-shadow">
      <Card.Header>
        <div className="d-flex justify-content-between align-items-start">
          <div className="fs-1 mb-2">{course.thumbnail}</div>
          <Badge bg={getLevelVariant(course.level)}>{course.level}</Badge>
        </div>
        <Card.Title className="fs-5 fw-semibold text-truncate-2">
          {course.title}
        </Card.Title>
        <Card.Subtitle className="text-muted text-truncate-3">
          {course.description}
        </Card.Subtitle>
      </Card.Header>

      <Card.Body className="d-flex flex-column gap-3">
        <div className="d-flex justify-content-between text-muted small">
          <span>⏱️ {course.duration}</span>
          <span>📖 {course.lessons?.length} lessons</span>
        </div>

        {showProgress && isEnrolled && (
          <div className="d-flex flex-column gap-2">
            <div className="d-flex justify-content-between small">
              <span>Progress</span>
              <span>{progressPercentage}%</span>
            </div>
            <ProgressBar now={progressPercentage} className="h-2" />
          </div>
        )}

        <div className="mt-auto pt-2">
          {isEnrolled ? (
            <Link to={`/courses/${course.id}`}>
              <Button className="w-100">
                {progressPercentage === 100
                  ? "Review Course"
                  : "Continue Learning"}
              </Button>
            </Link>
          ) : (
            <Link to={`/courses/${course.id}`}>
              <Button variant="outline-primary" className="w-100">
                View Course
              </Button>
            </Link>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default CourseCard;
