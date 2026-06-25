import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Feather } from 'lucide-react';
import storyData from '../data/story.json';

function validateStoryData(data) {
  if (!data || typeof data !== 'object') {
    throw new Error('Story data is missing or not an object.');
  }
  if (!Array.isArray(data.scenes) || data.scenes.length === 0) {
    throw new Error('Story data contains no scenes.');
  }
  for (let i = 0; i < data.scenes.length; i++) {
    const scene = data.scenes[i];
    if (!scene.id || typeof scene.id !== 'string') {
      throw new Error(`Scene at index ${i} is missing a valid "id" field.`);
    }
    if (!scene.text || typeof scene.text !== 'string') {
      throw new Error(`Scene "${scene.id}" is missing a valid "text" field.`);
    }
  }
}

function getSceneNumber(scene) {
  const match = scene.id.match(/scene_(\d+)/);
  if (!match) {
    console.warn(`Could not parse scene number from id "${scene.id}", defaulting to 0.`);
    return 0;
  }
  return parseInt(match[1], 10);
}

try {
  validateStoryData(storyData);
} catch (err) {
  throw new Error(`Invalid story data: ${err.message}`, { cause: err });
}

const SceneImage = ({ src, alt, fallbackText }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div style={{
        width: '100%',
        height: '300px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#a1a1aa',
        fontFamily: 'Inter, sans-serif',
        fontWeight: 300,
        fontSize: '0.85rem',
        fontStyle: 'italic',
      }}>
        {fallbackText}
      </div>
    );
  }

  return (
    <motion.img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      style={{ width: '100%', height: 'auto', maxHeight: '90vh', objectFit: 'contain', mixBlendMode: 'multiply', filter: 'contrast(1.08)', transform: 'scale(1.15)' }}
    />
  );
};

const StoryEngine = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentScene = storyData.scenes[sceneIndex];
  if (!currentScene) {
    throw new Error(
      `Scene index ${sceneIndex} is out of bounds (total scenes: ${storyData.scenes.length}).`
    );
  }

  const handleOpenCover = () => {
    setShowSplash(false);
  };

  const transitionSceneIndex = storyData.scenes.findIndex(
    (s) => s.id === 'scene_32'
  );

  const handleNext = useCallback(() => {
    if (transitionSceneIndex !== -1 && sceneIndex === transitionSceneIndex) {
      setIsTransitioning(true);
      setTimeout(() => {
        setSceneIndex(transitionSceneIndex + 1);
        setIsTransitioning(false);
      }, 2000);
    } else if (sceneIndex < storyData.scenes.length - 1) {
      setSceneIndex((prev) => prev + 1);
    }
  }, [sceneIndex, transitionSceneIndex]);

  const handlePrevious = useCallback(() => {
    if (sceneIndex > 0) {
      setSceneIndex(sceneIndex - 1);
    }
  }, [sceneIndex]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (showSplash) {
        if (e.key === ' ' || e.key === 'ArrowRight') {
          e.preventDefault();
          handleOpenCover();
        }
      } else {
        if (e.key === ' ' || e.key === 'ArrowRight') {
          e.preventDefault();
          handleNext();
        } else if (e.key === 'ArrowLeft') {
          handlePrevious();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showSplash, handleNext, handlePrevious]);

  const sceneVariants = {
    enter: { opacity: 0, y: 30 },
    center: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, y: -30, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  const illustrationVariants = {
    enter: { opacity: 0, filter: 'blur(8px)', y: 15 },
    center: { opacity: 1, filter: 'blur(0px)', y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, filter: 'blur(8px)', y: -15, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  const splashVariants = {
    enter: { opacity: 0, scale: 0.95 },
    center: { opacity: 1, scale: 1, transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <div style={{ height: '100vh', width: '100vw', backgroundColor: '#FDFDFD', color: '#262626', fontFamily: 'Georgia, serif', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '0 64px' }}>
      
      {/* Corner Brackets */}
      <div style={{ position: 'absolute', top: '48px', right: '48px', borderTop: '1px solid #d4d4d8', borderRight: '1px solid #d4d4d8', padding: '12px' }}>
        <Shield style={{ width: '24px', height: '24px', strokeWidth: 1.5, opacity: 0.65, color: '#262626' }} />
      </div>
      <div style={{ position: 'absolute', bottom: '48px', left: '48px', borderBottom: '1px solid #d4d4d8', borderLeft: '1px solid #d4d4d8', padding: '12px' }}>
        <Feather style={{ width: '24px', height: '24px', strokeWidth: 1.5, opacity: 0.65, color: '#262626' }} />
      </div>

      <AnimatePresence mode="wait">
        {showSplash ? (
          <motion.div variants={splashVariants} initial="enter" animate="center" exit="exit" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 60px' }}>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} style={{ fontWeight: 400, letterSpacing: '0.15em', fontSize: '3rem', marginBottom: '30px' }}>The Knight Turned Poet</motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }} style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, letterSpacing: '0.1em', fontSize: '0.85rem', color: '#737373', marginBottom: '120px' }}>An Interactive Manuscript</motion.p>
            <motion.button onClick={handleOpenCover} style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, letterSpacing: '0.1em', fontSize: '0.9rem', background: 'none', border: 'none', color: '#262626', cursor: 'pointer', padding: '16px 32px' }}>[ Open Cover ]</motion.button>
          </motion.div>
        ) : (
          <>
            <AnimatePresence>
              {isTransitioning && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.5, ease: 'easeInOut' }} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: '#FDFDFD', zIndex: 1000 }} />
              )}
            </AnimatePresence>

            <motion.div variants={sceneVariants} initial="enter" animate="center" exit="exit" key={currentScene.id} style={{ width: '100%', maxWidth: '1024px', margin: '0 auto', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: '96px', padding: '0 32px' }}>
              
              {/* Left Column - Prose Text */}
              <div style={{ width: '50%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start' }}>
                <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontStyle: 'italic', fontSize: '0.85rem', color: '#737373', marginBottom: '24px' }}>
                  Scene {getSceneNumber(currentScene)}: {currentScene.act || 'Unknown Act'}
                </motion.h2>
                <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} style={{ fontSize: '1.5rem', lineHeight: 1.8, fontWeight: 400, color: '#262626', marginBottom: '48px' }}>
                  {currentScene.text}
                </motion.p>
                {sceneIndex < storyData.scenes.length - 1 && (
                  <motion.button onClick={handleNext} style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, letterSpacing: '0.15em', textTransform: 'uppercase', fontSize: '0.85rem', background: 'none', border: 'none', color: '#262626', cursor: 'pointer', padding: '14px 28px', textAlign: 'left' }}>
                    {currentScene.action}
                  </motion.button>
                )}
              </div>

              {/* Right Column - Dynamic Image Asset */}
              <motion.div variants={illustrationVariants} style={{ width: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                {(() => {
                  const sceneNumber = getSceneNumber(currentScene);
                  const correctSrc = `/assets/Scene ${sceneNumber}.png`;
                  return (
                    <SceneImage
                      key={currentScene.id}
                      src={correctSrc}
                      alt={currentScene.illustration || `Scene ${sceneNumber}`}
                      fallbackText={currentScene.illustration || 'Illustration unavailable'}
                    />
                  );
                })()}
              </motion.div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StoryEngine;
