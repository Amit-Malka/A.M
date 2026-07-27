import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Header from './Header';
import { ThemeProvider } from '../theme/ThemeProvider';

test('renders theme toggle', () => {
  render(
    <ThemeProvider>
      <Header />
    </ThemeProvider>
  );
  expect(screen.getByRole('button', { name: /toggle (dark|light) mode/i })).toBeInTheDocument();
});

test('mobile menu toggle exposes aria-expanded', async () => {
  const user = userEvent.setup();
  render(
    <ThemeProvider>
      <Header />
    </ThemeProvider>
  );
  const toggle = screen.getByRole('button', { name: /toggle menu/i });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await user.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
});
