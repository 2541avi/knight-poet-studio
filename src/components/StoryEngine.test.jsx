import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import StoryEngine from './StoryEngine';
import storyData from '../data/story.json';

describe('StoryEngine', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('splash screen', () => {
    it('renders title on splash screen', () => {
      render(<StoryEngine />);
      expect(screen.getByText('The Knight Turned Poet')).toBeInTheDocument();
    });

    it('renders subtitle', () => {
      render(<StoryEngine />);
      expect(screen.getByText('An Interactive Manuscript')).toBeInTheDocument();
    });

    it('renders the Open Cover button', () => {
      render(<StoryEngine />);
      expect(screen.getByText('[ Open Cover ]')).toBeInTheDocument();
    });

    it('hides splash screen after clicking Open Cover', async () => {
      render(<StoryEngine />);
      fireEvent.click(screen.getByText('[ Open Cover ]'));
      await waitFor(() => {
        expect(screen.queryByText('The Knight Turned Poet')).not.toBeInTheDocument();
      });
    });

    it('shows the first scene after dismissing splash', async () => {
      render(<StoryEngine />);
      fireEvent.click(screen.getByText('[ Open Cover ]'));
      await waitFor(() => {
        expect(screen.getByText(storyData.scenes[0].text)).toBeInTheDocument();
      });
    });
  });

  describe('scene navigation', () => {
    const openCover = () => {
      fireEvent.click(screen.getByText('[ Open Cover ]'));
    };

    it('displays scene heading with act name', async () => {
      render(<StoryEngine />);
      openCover();
      await waitFor(() => {
        expect(screen.getByText(/Scene 1:/)).toBeInTheDocument();
        expect(screen.getByText(new RegExp(storyData.scenes[0].act))).toBeInTheDocument();
      });
    });

    it('displays the action button text from story data', async () => {
      render(<StoryEngine />);
      openCover();
      await waitFor(() => {
        expect(screen.getByText(storyData.scenes[0].action)).toBeInTheDocument();
      });
    });

    it('advances to next scene on action button click', async () => {
      render(<StoryEngine />);
      openCover();
      await waitFor(() => {
        expect(screen.getByText(storyData.scenes[0].text)).toBeInTheDocument();
      });
      fireEvent.click(screen.getByText(storyData.scenes[0].action));
      await waitFor(() => {
        expect(screen.getByText(storyData.scenes[1].text)).toBeInTheDocument();
      });
    });

    it('renders scene illustration image with correct src and alt', async () => {
      render(<StoryEngine />);
      openCover();
      await waitFor(() => {
        const img = screen.getByAltText(storyData.scenes[0].illustration);
        expect(img).toBeInTheDocument();
        expect(img).toHaveAttribute('src', '/assets/Scene 1.png');
      });
    });
  });

  describe('keyboard navigation', () => {
    it('opens cover with Space key', async () => {
      render(<StoryEngine />);
      fireEvent.keyDown(window, { key: ' ' });
      await waitFor(() => {
        expect(screen.queryByText('The Knight Turned Poet')).not.toBeInTheDocument();
        expect(screen.getByText(storyData.scenes[0].text)).toBeInTheDocument();
      });
    });

    it('opens cover with ArrowRight key', async () => {
      render(<StoryEngine />);
      fireEvent.keyDown(window, { key: 'ArrowRight' });
      await waitFor(() => {
        expect(screen.getByText(storyData.scenes[0].text)).toBeInTheDocument();
      });
    });

    it('advances scene with ArrowRight after cover is opened', async () => {
      render(<StoryEngine />);
      fireEvent.keyDown(window, { key: 'ArrowRight' });
      await waitFor(() => {
        expect(screen.getByText(storyData.scenes[0].text)).toBeInTheDocument();
      });
      fireEvent.keyDown(window, { key: 'ArrowRight' });
      await waitFor(() => {
        expect(screen.getByText(storyData.scenes[1].text)).toBeInTheDocument();
      });
    });

    it('goes back with ArrowLeft', async () => {
      render(<StoryEngine />);
      fireEvent.keyDown(window, { key: 'ArrowRight' }); // open cover
      await waitFor(() => {
        expect(screen.getByText(storyData.scenes[0].text)).toBeInTheDocument();
      });
      fireEvent.keyDown(window, { key: 'ArrowRight' }); // go to scene 2
      await waitFor(() => {
        expect(screen.getByText(storyData.scenes[1].text)).toBeInTheDocument();
      });
      fireEvent.keyDown(window, { key: 'ArrowLeft' }); // back to scene 1
      await waitFor(() => {
        expect(screen.getByText(storyData.scenes[0].text)).toBeInTheDocument();
      });
    });

    it('does not go below scene index 0 with ArrowLeft', async () => {
      render(<StoryEngine />);
      fireEvent.keyDown(window, { key: 'ArrowRight' }); // open cover
      await waitFor(() => {
        expect(screen.getByText(storyData.scenes[0].text)).toBeInTheDocument();
      });
      fireEvent.keyDown(window, { key: 'ArrowLeft' }); // try to go before first scene
      await waitFor(() => {
        expect(screen.getByText(storyData.scenes[0].text)).toBeInTheDocument();
      });
    });
  });

  describe('corner decorations', () => {
    it('renders Shield and Feather icons', () => {
      render(<StoryEngine />);
      const svgs = document.querySelectorAll('svg');
      expect(svgs.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('scene 32 transition', () => {
    it('triggers transition overlay at scene index 31', async () => {
      render(<StoryEngine />);
      fireEvent.keyDown(window, { key: 'ArrowRight' }); // open cover

      await waitFor(() => {
        expect(screen.getByText(storyData.scenes[0].text)).toBeInTheDocument();
      });

      // Navigate to scene index 31
      for (let i = 0; i < 31; i++) {
        fireEvent.keyDown(window, { key: 'ArrowRight' });
      }

      await waitFor(() => {
        expect(screen.getByText(storyData.scenes[31].text)).toBeInTheDocument();
      });

      // Trigger the special transition at scene 31 → 32
      fireEvent.keyDown(window, { key: 'ArrowRight' });

      // Advance past the 2-second timeout
      vi.advanceTimersByTime(2500);

      await waitFor(() => {
        expect(screen.getByText(storyData.scenes[32].text)).toBeInTheDocument();
      });
    });
  });
});
