import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders the StoryEngine splash screen title', () => {
    render(<App />);
    expect(screen.getByText('The Knight Turned Poet')).toBeInTheDocument();
  });

  it('renders the Open Cover button', () => {
    render(<App />);
    expect(screen.getByText('[ Open Cover ]')).toBeInTheDocument();
  });
});
