import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge, Button, Card, Container, ProgressBar } from "react-bootstrap";
import ReactMarkdown from "react-markdown";
import { Link, useNavigate, useParams } from "react-router";
import axiosInstance from "../../api/client";
import QuizQuestion from "../ui/QuizQuestion";

const LessonPage = () => {
  const { courseId, lessonIndex } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [attempts, setAttempt] = useState(0);

  useEffect(() => {
    axiosInstance(`/courses/${courseId}/lessons/${lessonIndex}`).then((res) =>
      setCourse(res.data)
    );
  }, [courseId, lessonIndex, attempts]);

  // const course = mockCourses.find((c) => c.id === Number(courseId));
  // const lesson = course?.lessons.find((l) => l.id === Number(lessonId));

  const lesson = course?.lessons?.find(
    (less) => less.orderIndex === Number(lessonIndex)
  );

  if (!course || !lesson) {
    return (
      <Container className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <h1 className="h2 mb-4">Lesson not found</h1>
          <Link to="/courses">
            <Button>Back to Courses</Button>
          </Link>
        </div>
      </Container>
    );
  }
  const { info, progress } = course;
  const { question } = lesson;
  const isEnrolled = !!info;
  const isCompleted =
    progress.currentLessonIndex > Number(lessonIndex) || false;
  const percentage = info?.percentage || 0;

  const nextLesson = course.lessons.find(
    (less) => less.orderIndex === Number(lessonIndex) + 1
  );
  const prevLesson = course.lessons.find(
    (less) => less.orderIndex === Number(lessonIndex) - 1
  );

  const handleCorrectAnswer = () => {
    // completeLesson(course.id, lesson.id);
  };

  const handleNextLesson = () => {
    if (nextLesson) {
      navigate(`/courses/${course.id}/lessons/${nextLesson.orderIndex}`);
    } else {
      navigate(`/courses/${course.id}`);
    }
  };

  // Check if next lesson is accessible
  const isNextLessonAccessible = () => {
    if (!nextLesson) return false;
    if (!question) return true;
    return isCompleted;
  };

  return (
    <Container className="py-4">
      {/* Header */}
      <div className="mb-4">
        <div className="d-flex align-items-center gap-3 mb-4">
          <Link to={`/courses/${course.id}`}>
            <Button variant="outline-primary" size="sm">
              <ArrowLeft className="w-4 h-4 me-2" />
              Back to Course
            </Button>
          </Link>

          <div className="flex-grow-1">
            <div className="d-flex justify-content-between small mb-2">
              <span className="text-muted">
                Lesson {lesson.orderIndex + 1} of {course.lessons.length}
              </span>
              <span className="text-muted">Course Progress: {percentage}%</span>
            </div>
            <ProgressBar now={percentage} className="h-2" />
          </div>
        </div>

        <div className="d-flex align-items-start justify-content-between">
          <div>
            <h1 className="h2 fw-bold mb-2">{lesson.title}</h1>
            <p className="lead text-muted">{course.title}</p>
          </div>

          {isCompleted && (
            <Badge bg="success" className="d-flex align-items-center gap-2 p-2">
              <span>✅</span>
              <span>Completed</span>
            </Badge>
          )}
        </div>
      </div>

      {/* Lesson Content */}
      <Card className="mb-4">
        <Card.Header>
          <div className="d-flex align-items-center gap-2">
            <span>📖</span>
            <span>Lesson Content</span>
          </div>
        </Card.Header>

        <Card.Body className="prose prose-lg dark:prose-invert max-w-none">
          <ReactMarkdown>{lesson.content}</ReactMarkdown>
        </Card.Body>
      </Card>

      {/* Quiz Section */}
      {question && (
        <QuizQuestion
          question={question}
          onCorrectAnswer={handleCorrectAnswer}
          onSubmit={() => setAttempt((a) => a + 1)}
        />
      )}

      {/* Navigation */}
      <div className="d-flex justify-content-between align-items-center mt-4 pt-4 border-top">
        <div>
          {prevLesson ? (
            <Link to={`/courses/${course.id}/lessons/${prevLesson.orderIndex}`}>
              <Button variant="outline-primary">
                <ArrowLeft className="w-4 h-4 me-2" />
                Previous: {prevLesson.title}
              </Button>
            </Link>
          ) : (
            <div></div>
          )}
        </div>

        <div>
          {nextLesson ? (
            <Button
              onClick={handleNextLesson}
              disabled={!isNextLessonAccessible()}
              className="min-width-200"
            >
              Next: {nextLesson.title}
              <ArrowRight className="w-4 h-4 ms-2" />
            </Button>
          ) : (
            <Link to={`/courses/${course.id}`}>
              <Button className="min-width-200">
                Course Complete! 🎉
                <ArrowRight className="w-4 h-4 ms-2" />
              </Button>
            </Link>
          )}
        </div>
      </div>

      {!isNextLessonAccessible() && nextLesson && question && (
        <div className="mt-4 p-3 bg-warning bg-opacity-10 border border-warning rounded">
          <p className="small text-warning mb-0">
            💡 Complete the quiz above to unlock the next lesson!
          </p>
        </div>
      )}
    </Container>
  );
};

export default LessonPage;
