import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { expect, test } from 'vitest';
import App from './App.jsx';

test('renders weather search form', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Weather API' })).toBeInTheDocument();
  expect(screen.getByLabelText('City')).toHaveValue('Warsaw');
  expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument();
});
