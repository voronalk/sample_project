import { useState, useEffect } from "react";
import { Form, Container, Row, Col, Badge } from "react-bootstrap";
import axiosInstance from "../../api/client";
import CourseCard from "../ui/CourseCard";

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axiosInstance.get("/courses").then((res) => {
      setCourses(res.data);
    });
  }, []);

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = levelFilter === "all" || course.level === levelFilter;

    return matchesSearch && matchesLevel;
  });

  const levels = ["Beginner", "Intermediate", "Advanced"];

  return (
    <Container className="py-4">
      <div className="mb-4">
        <h1 className="display-6 fw-bold">Course Catalog</h1>
        <p className="text-muted">
          Discover new skills and advance your knowledge
        </p>
      </div>

      {/* Filters */}
      <Row className="g-3 mb-4">
        <Col md={8}>
          <Form.Control
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Col>
        <Col md={4}>
          <Form.Select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
          >
            <option value="all">All Levels</option>
            {levels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      {/* Stats */}
      <div className="d-flex flex-wrap gap-2 mb-4">
        <Badge bg="secondary" className="fs-6">
          {filteredCourses.length} courses found
        </Badge>
        {levelFilter !== "all" && (
          <Badge bg="light" text="dark" className="fs-6">
            Level: {levelFilter}
          </Badge>
        )}
        {searchTerm && (
          <Badge bg="light" text="dark" className="fs-6">
            Search: "{searchTerm}"
          </Badge>
        )}
      </div>

      {/* Course Grid */}
      {filteredCourses.length > 0 ? (
        <Row className="g-4">
          {filteredCourses.map((course) => (
            <Col key={course.id} md={6} lg={4}>
              <CourseCard course={course} showProgress={true} />
            </Col>
          ))}
        </Row>
      ) : (
        <div className="text-center py-5">
          <div className="display-1 mb-3">🔍</div>
          <h3 className="h4 mb-2">No courses found</h3>
          <p className="text-muted">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </Container>
  );
};

export default Courses;
