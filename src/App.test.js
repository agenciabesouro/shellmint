// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders shellmint title', () => {
    render(<App />);
    const titleElement = screen.getByText(/shellmint/i);
    expect(titleElement).toBeInTheDocument();
});
