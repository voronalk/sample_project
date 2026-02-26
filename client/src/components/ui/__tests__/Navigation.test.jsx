import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import Navigation from '../Navigation';

describe('Navigation', () => {
  it('renders navigation links', () => {
    render(
      <MemoryRouter>
        <Navigation />
      </MemoryRouter>
    );
    expect(screen.getByText(/LearnHub/i)).to.exist;
    expect(screen.getByText(/courses/i)).to.exist;
    expect(screen.getByText(/dashboard/i)).to.exist;
  });
});
