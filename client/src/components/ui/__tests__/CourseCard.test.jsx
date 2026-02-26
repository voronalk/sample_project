import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import CourseCard from '../CourseCard';

const mockCourse = {
  id: 1,
  title: 'Sample Course',
  description: 'A test course',
  image: 'test.jpg',
  duration: '1h',
  lessons: [{ id: 1, title: 'Lesson 1' }],
};

describe('CourseCard', () => {
  it('renders course title and description', () => {
    render(
      <MemoryRouter>
        <CourseCard course={mockCourse} />
      </MemoryRouter>
    );
    expect(screen.getByText('Sample Course')).to.exist;
    expect(screen.getByText('A test course')).to.exist;
  });


});
