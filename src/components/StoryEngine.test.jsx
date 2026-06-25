import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import StoryEngine from './StoryEngine';
import storyData from '../data/story.json';

// ── Helpers ─────────────────────────────────────────────────────────

const scenes = storyData.scenes;

function renderAndOpenCover() {
  render(<StoryEngine />);
  fireEvent.click(screen.getByText('[ Open Cover ]'));
}

function pressKey(key) {
  fireEvent.keyDown(window, { key });
}

async function expectSceneVisible(index) {
  await waitFor(() => {
    expect(screen.getByText(scenes[index].text)).toBeInTheDocument();
  });
}

// ── Tests ───────────────────────────────────────────────────────────

describe('StoryEngine', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  // ── Splash screen ───────────────────────────────────────────────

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
      renderAndOpenCover();
      await waitFor(() => {
        expect(screen.queryByText('The Knight Turned Poet')).not.toBeInTheDocument();
      });
    });

    it('shows the first scene after dismissing splash', async () => {
      renderAndOpenCover();
      await expectSceneVisible(0);
    });
  });

  // ── Scene navigation (button clicks) ───────────────────────────

  describe('scene navigation', () => {
    it('displays scene heading with act name', async () => {
      renderAndOpenCover();
      await waitFor(() => {
        expect(screen.getByText(/Scene 1:/)).toBeInTheDocument();
        expect(screen.getByText(new RegExp(scenes[0].act))).toBeInTheDocument();
      });
    });

    it('displays the action button text from story data', async () => {
      renderAndOpenCover();
      await waitFor(() => {
        expect(screen.getByText(scenes[0].action)).toBeInTheDocument();
      });
    });

    it('advances to next scene on action button click', async () => {
      renderAndOpenCover();
      await expectSceneVisible(0);

      fireEvent.click(screen.getByText(scenes[0].action));
      await expectSceneVisible(1);
    });

    it('renders scene illustration image with correct src and alt', async () => {
      renderAndOpenCover();
      await waitFor(() => {
        const img = screen.getByAltText(scenes[0].illustration);
        expect(img).toBeInTheDocument();
        expect(img).toHaveAttribute('src', '/assets/Scene 1.png');
      });
    });
  });

  // ── Keyboard navigation ─────────────────────────────────────────

  describe('keyboard navigation', () => {
    it('opens cover with Space key', async () => {
      render(<StoryEngine />);
      pressKey(' ');
      await waitFor(() => {
        expect(screen.queryByText('The Knight Turned Poet')).not.toBeInTheDocument();
      });
      await expectSceneVisible(0);
    });

    it('opens cover with ArrowRight key', async () => {
      render(<StoryEngine />);
      pressKey('ArrowRight');
      await expectSceneVisible(0);
    });

    it('advances scene with ArrowRight after cover is opened', async () => {
      render(<StoryEngine />);
      pressKey('ArrowRight');
      await expectSceneVisible(0);

      pressKey('ArrowRight');
      await expectSceneVisible(1);
    });

    it('goes back with ArrowLeft', async () => {
      render(<StoryEngine />);
      pressKey('ArrowRight');
      await expectSceneVisible(0);

      pressKey('ArrowRight');
      await expectSceneVisible(1);

      pressKey('ArrowLeft');
      await expectSceneVisible(0);
    });

    it('does not go below scene index 0 with ArrowLeft', async () => {
      render(<StoryEngine />);
      pressKey('ArrowRight');
      await expectSceneVisible(0);

      pressKey('ArrowLeft');
      await expectSceneVisible(0);
    });
  });

  // ── Corner decorations ──────────────────────────────────────────

  describe('corner decorations', () => {
    it('renders Shield and Feather icons', () => {
      render(<StoryEngine />);
      const svgs = document.querySelectorAll('svg');
      expect(svgs.length).toBeGreaterThanOrEqual(2);
    });
  });

  // ── Scene 32 special transition ─────────────────────────────────

  describe('scene 32 transition', () => {
    it('triggers transition overlay at scene index 31', async () => {
      render(<StoryEngine />);
      pressKey('ArrowRight');
      await expectSceneVisible(0);

      for (let i = 0; i < 31; i++) {
        pressKey('ArrowRight');
      }
      await expectSceneVisible(31);

      pressKey('ArrowRight');
      vi.advanceTimersByTime(2500);
      await expectSceneVisible(32);
    });
  });
});
