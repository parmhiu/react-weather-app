import { render, screen } from '@testing-library/react';
import App from './App';

test('renders weather search input', () => {
  render(<App />);
  expect(screen.getByLabelText(/city/i)).toBeInTheDocument();
});
