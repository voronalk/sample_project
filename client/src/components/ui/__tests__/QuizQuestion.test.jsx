import { render, screen, fireEvent } from '@testing-library/react';
import QuizQuestion from '../QuizQuestion';
import { vi } from 'vitest';

const mockQuestion = {
  id: 1,
  text: 'What is 2 + 2?',
  answers: [
    { id: 1, text: '3' },
    { id: 2, text: '4', isCorrect: true },
    { id: 3, text: '5' },
  ],
};

describe('QuizQuestion', () => {
  it('renders question and options', () => {
    render(
      <QuizQuestion
        question={mockQuestion}
        onCorrectAnswer={() => {}}
        onSubmit={() => {}}
      />
    );
    expect(screen.getByText('What is 2 + 2?')).to.exist;
    mockQuestion.answers.forEach(option => {
      expect(screen.getByText(option.text)).to.exist;
    });
  });

  it('selects an option when clicked', () => {
    render(
      <QuizQuestion
        question={mockQuestion}
        onCorrectAnswer={() => {}}
        onSubmit={() => {}}
      />
    );
    const radio = screen.getByLabelText('4');
    expect(radio.checked).toBe(false);
    radio.click();
    expect(radio.checked).toBe(true);
  });
});
