import { Link } from "react-router";
import { Card, Button, Badge } from "react-bootstrap";

const LessonCard = ({
  lesson,
  courseId,
  isNextLesson = false,
  isCompleted = false,
  isAccessible = false,
}) => {
  console.log({ lesson, courseId, isNextLesson });

  // Determine if lesson is accessible
  // const isAccessible = () => {
  //   if (lesson.orderIndex === 0) return true; // First lesson is always accessible
  //   if (!courseProgress) return false;

  //   // Check if previous lesson is completed
  //   return courseProgress.completedLessons.length >= lesson.orderIndex;
  // };

  const getStatusIcon = () => {
    if (isCompleted) return "✅";
    if (isAccessible) return "📖";
    return "🔒";
  };

  const getStatusText = () => {
    if (isCompleted) return "Completed";
    if (isAccessible) return "Available";
    return "Locked";
  };

  const getStatusVariant = () => {
    if (isCompleted) return "success";
    if (isAccessible) return "primary";
    return "secondary";
  };

  return (
    <Card
      className={`hover-shadow ${!isAccessible ? "opacity-75" : ""}`}
      border={isNextLesson ? "primary" : undefined}
    >
      <Card.Header className="pb-2">
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-3">
            <span className="fs-4">{getStatusIcon()}</span>
            <span className="text-truncate">{lesson.title}</span>
          </div>
          <Badge bg={getStatusVariant()}>{getStatusText()}</Badge>
        </div>
      </Card.Header>

      <Card.Body className="pt-0">
        <div className="d-flex justify-content-between align-items-center">
          <span className="small text-muted">
            Lesson {lesson.orderIndex + 1}
          </span>

          {isAccessible ? (
            <Link to={`/courses/${courseId}/lessons/${lesson.orderIndex}`}>
              <Button
                size="sm"
                variant={isCompleted ? "outline-primary" : "primary"}
              >
                {isCompleted ? "Review" : "Start"}
              </Button>
            </Link>
          ) : (
            <Button size="sm" disabled>
              Locked
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default LessonCard;
