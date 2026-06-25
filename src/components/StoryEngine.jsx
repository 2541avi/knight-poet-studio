import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Feather } from 'lucide-react';
import storyData from '../data/story.json';
import {
  parseSceneNumber,
  getImagePath,
  sceneVariants,
  illustrationVariants,
  splashVariants,
} from '../utils/storyHelpers';

// ── Shared animation config ─────────────────────────────────────────

const EASE = [0.22, 1, 0.36, 1];
const TRANSITION_DELAY_MS = 2000;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

// ── Styles ──────────────────────────────────────────────────────────

const styles = {
  page: {
    height: '100vh',
    width: '100vw',
    backgroundColor: '#FDFDFD',
    color: '#262626',
    fontFamily: 'Georgia, serif',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    padding: '0 64px',
  },

  cornerIcon: {
    width: '24px',
    height: '24px',
    strokeWidth: 1.5,
    opacity: 0.65,
    color: '#262626',
  },

  cornerTopRight: {
    position: 'absolute',
    top: '48px',
    right: '48px',
    borderTop: '1px solid #d4d4d8',
    borderRight: '1px solid #d4d4d8',
    padding: '12px',
  },

  cornerBottomLeft: {
    position: 'absolute',
    bottom: '48px',
    left: '48px',
    borderBottom: '1px solid #d4d4d8',
    borderLeft: '1px solid #d4d4d8',
    padding: '12px',
  },

  splashContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '0 60px',
  },

  title: {
    fontWeight: 400,
    letterSpacing: '0.15em',
    fontSize: '3rem',
    marginBottom: '30px',
  },

  subtitle: {
    fontFamily: 'Inter, sans-serif',
    fontWeight: 300,
    letterSpacing: '0.1em',
    fontSize: '0.85rem',
    color: '#737373',
    marginBottom: '120px',
  },

  openCoverBtn: {
    fontFamily: 'Inter, sans-serif',
    fontWeight: 300,
    letterSpacing: '0.1em',
    fontSize: '0.9rem',
    background: 'none',
    border: 'none',
    color: '#262626',
    cursor: 'pointer',
    padding: '16px 32px',
  },

  transitionOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: '#FDFDFD',
    zIndex: 1000,
  },

  sceneLayout: {
    width: '100%',
    maxWidth: '1024px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '96px',
    padding: '0 32px',
  },

  proseColumn: {
    width: '50%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

  sceneHeading: {
    fontFamily: 'Inter, sans-serif',
    fontWeight: 300,
    fontStyle: 'italic',
    fontSize: '0.85rem',
    color: '#737373',
    marginBottom: '24px',
  },

  sceneText: {
    fontSize: '1.5rem',
    lineHeight: 1.8,
    fontWeight: 400,
    color: '#262626',
    marginBottom: '48px',
  },

  actionBtn: {
    fontFamily: 'Inter, sans-serif',
    fontWeight: 300,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    fontSize: '0.85rem',
    background: 'none',
    border: 'none',
    color: '#262626',
    cursor: 'pointer',
    padding: '14px 28px',
    textAlign: 'left',
  },

  illustrationColumn: {
    width: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },

  sceneImage: {
    width: '100%',
    height: 'auto',
    maxHeight: '90vh',
    objectFit: 'contain',
    mixBlendMode: 'multiply',
    filter: 'contrast(1.08)',
    transform: 'scale(1.15)',
  },
};

// ── Component ───────────────────────────────────────────────────────

const StoryEngine = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentScene = storyData.scenes[sceneIndex];
  const isOnLastScene = sceneIndex >= storyData.scenes.length - 1;

  const handleOpenCover = () => setShowSplash(false);

  const handleNext = () => {
    if (sceneIndex === 31) {
      setIsTransitioning(true);
      setTimeout(() => {
        setSceneIndex(32);
        setIsTransitioning(false);
      }, TRANSITION_DELAY_MS);
    } else if (!isOnLastScene) {
      setSceneIndex((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (sceneIndex > 0) {
      setSceneIndex(sceneIndex - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        showSplash ? handleOpenCover() : handleNext();
      } else if (e.key === 'ArrowLeft' && !showSplash) {
        handlePrevious();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showSplash, sceneIndex, isTransitioning]);

  return (
    <div style={styles.page}>

      {/* Corner brackets */}
      <div style={styles.cornerTopRight}>
        <Shield style={styles.cornerIcon} />
      </div>
      <div style={styles.cornerBottomLeft}>
        <Feather style={styles.cornerIcon} />
      </div>

      <AnimatePresence mode="wait">
        {showSplash ? (
          <SplashScreen onOpen={handleOpenCover} />
        ) : (
          <>
            <TransitionOverlay visible={isTransitioning} />

            <motion.div
              key={currentScene.id}
              variants={sceneVariants}
              initial="enter"
              animate="center"
              exit="exit"
              style={styles.sceneLayout}
            >
              <ProseColumn
                scene={currentScene}
                isOnLastScene={isOnLastScene}
                onNext={handleNext}
              />

              <IllustrationColumn scene={currentScene} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

// ── Sub-components ──────────────────────────────────────────────────

function SplashScreen({ onOpen }) {
  return (
    <motion.div
      variants={splashVariants}
      initial="enter"
      animate="center"
      exit="exit"
      style={styles.splashContainer}
    >
      <motion.h1
        {...fadeUp(0.3)}
        style={styles.title}
      >
        The Knight Turned Poet
      </motion.h1>

      <motion.p
        {...fadeUp(0.6)}
        style={styles.subtitle}
      >
        An Interactive Manuscript
      </motion.p>

      <motion.button onClick={onOpen} style={styles.openCoverBtn}>
        [ Open Cover ]
      </motion.button>
    </motion.div>
  );
}

function TransitionOverlay({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          style={styles.transitionOverlay}
        />
      )}
    </AnimatePresence>
  );
}

function ProseColumn({ scene, isOnLastScene, onNext }) {
  return (
    <div style={styles.proseColumn}>
      <motion.h2 {...fadeUp(0.2)} style={styles.sceneHeading}>
        Scene {parseSceneNumber(scene.id)}: {scene.act}
      </motion.h2>

      <motion.p {...fadeUp(0.3)} style={styles.sceneText}>
        {scene.text}
      </motion.p>

      {!isOnLastScene && (
        <motion.button onClick={onNext} style={styles.actionBtn}>
          {scene.action}
        </motion.button>
      )}
    </div>
  );
}

function IllustrationColumn({ scene }) {
  return (
    <motion.div variants={illustrationVariants} style={styles.illustrationColumn}>
      <motion.img
        src={getImagePath(scene.id)}
        alt={scene.illustration}
        style={styles.sceneImage}
      />
    </motion.div>
  );
}

export default StoryEngine;
