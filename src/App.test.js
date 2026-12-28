import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from './app/store';
import App from './App';

test('shows an empty cart at /cart', async () => {
  window.scrollTo = jest.fn();
  window.history.pushState({}, '', '/cart');
  render(<App />, { wrapper: ({ children }) => <Provider store={store}>{children}</Provider> });
  expect(await screen.findByText(/no items/i)).toBeInTheDocument();
});
