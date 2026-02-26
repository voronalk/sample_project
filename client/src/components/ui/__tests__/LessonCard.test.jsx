import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import LessonCard from '../LessonCard';

const mockLesson = {
  id: 1,
  title: 'Lesson 1',
  orderIndex: 0,
};

describe('LessonCard', () => {
  it('renders lesson title and description', () => {
    render(
      <MemoryRouter>
        <LessonCard lesson={mockLesson} />
      </MemoryRouter>
    );
    const allLessonTitles = screen.getAllByText('Lesson 1');
    expect(allLessonTitles.length).to.be.greaterThan(0);
  });

  it('shows incomplete status', () => {
    render(
      <MemoryRouter>
        <LessonCard lesson={mockLesson} />
      </MemoryRouter>
    );
    const lockedElements = screen.getAllByText(/locked/i);
    expect(lockedElements.length).to.be.greaterThan(0);
  });
});
