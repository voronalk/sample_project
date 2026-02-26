import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import ProtectedRoute from '../ProtectedRoute';

const DummyComponent = () => <div>Protected Content</div>;

describe('ProtectedRoute', () => {
  it('renders children when authenticated', () => {
    const isAuthenticated = true;
    const { getByText } = render(
      <MemoryRouter>
        <ProtectedRoute isAuthenticated={isAuthenticated}>
          <DummyComponent />
        </ProtectedRoute>
      </MemoryRouter>
    );
    expect(getByText('Protected Content')).to.exist;
  });

  it('does not render children when not authenticated', () => {
    const isAuthenticated = false;
    const { queryByText } = render(
      <MemoryRouter>
        <ProtectedRoute isAuthenticated={isAuthenticated}>
          <DummyComponent />
        </ProtectedRoute>
      </MemoryRouter>
    );
    expect(queryByText('Protected Content')).to.not.exist;
  });
});
