import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Feather } from 'lucide-react';
import storyData from '../data/story.json';
import {
  parseSceneNumber,
  getImagePath,
  isLastScene,
  sceneVariants,
  illustrationVariants,
  splashVariants,
} from '../utils/storyHelpers';
import { colors, fonts, fadeUpProps } from '../utils/theme';
import CornerBracket from './CornerBracket';

const TRANSITION_SCENE_INDEX = 31;
const TRANSITION_DURATION_MS = 2000;

const StoryEngine = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentScene = storyData.scenes[sceneIndex];

  const handleOpenCover = () => {
    setShowSplash(false);
  };

  const handleNext = () => {
    if (sceneIndex === TRANSITION_SCENE_INDEX) {
      setIsTransitioning(true);
      setTimeout(() => {
        setSceneIndex(TRANSITION_SCENE_INDEX + 1);
        setIsTransitioning(false);
      }, TRANSITION_DURATION_MS);
    } else if (!isLastScene(sceneIndex, storyData.scenes.length)) {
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
  }, [showSplash, sceneIndex, isTransitioning]);

  return (
    <div style={{ height: '100vh', width: '100vw', backgroundColor: colors.background, color: colors.text, fontFamily: fonts.serif, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '0 64px' }}>
      
      <CornerBracket position="top-right" icon={Shield} />
      <CornerBracket position="bottom-left" icon={Feather} />

      <AnimatePresence mode="wait">
        {showSplash ? (
          <motion.div variants={splashVariants} initial="enter" animate="center" exit="exit" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 60px' }}>
            <motion.h1 {...fadeUpProps(1, 0.3, 30)} style={{ fontWeight: 400, letterSpacing: '0.15em', fontSize: '3rem', marginBottom: '30px' }}>The Knight Turned Poet</motion.h1>
            <motion.p {...fadeUpProps(0.8, 0.6)} style={{ fontFamily: fonts.sans, fontWeight: 300, letterSpacing: '0.1em', fontSize: '0.85rem', color: colors.textMuted, marginBottom: '120px' }}>An Interactive Manuscript</motion.p>
            <motion.button onClick={handleOpenCover} style={{ fontFamily: fonts.sans, fontWeight: 300, letterSpacing: '0.1em', fontSize: '0.9rem', background: 'none', border: 'none', color: colors.text, cursor: 'pointer', padding: '16px 32px' }}>[ Open Cover ]</motion.button>
          </motion.div>
        ) : (
          <>
            <AnimatePresence>
              {isTransitioning && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.5, ease: 'easeInOut' }} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: colors.background, zIndex: 1000 }} />
              )}
            </AnimatePresence>

            <motion.div variants={sceneVariants} initial="enter" animate="center" exit="exit" key={currentScene.id} style={{ width: '100%', maxWidth: '1024px', margin: '0 auto', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: '96px', padding: '0 32px' }}>
              
              {/* Left Column - Prose Text */}
              <div style={{ width: '50%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start' }}>
                <motion.h2 {...fadeUpProps(0.8, 0.2)} style={{ fontFamily: fonts.sans, fontWeight: 300, fontStyle: 'italic', fontSize: '0.85rem', color: colors.textMuted, marginBottom: '24px' }}>
                  Scene {parseSceneNumber(currentScene.id)}: {currentScene.act}
                </motion.h2>
                <motion.p {...fadeUpProps(0.8, 0.3)} style={{ fontSize: '1.5rem', lineHeight: 1.8, fontWeight: 400, color: colors.text, marginBottom: '48px' }}>
                  {currentScene.text}
                </motion.p>
                {!isLastScene(sceneIndex, storyData.scenes.length) && (
                  <motion.button onClick={handleNext} style={{ fontFamily: fonts.sans, fontWeight: 300, letterSpacing: '0.15em', textTransform: 'uppercase', fontSize: '0.85rem', background: 'none', border: 'none', color: colors.text, cursor: 'pointer', padding: '14px 28px', textAlign: 'left' }}>
                    {currentScene.action}
                  </motion.button>
                )}
              </div>

              {/* Right Column - Dynamic Image Asset */}
              <motion.div variants={illustrationVariants} style={{ width: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <motion.img 
                  src={getImagePath(currentScene.id)} 
                  alt={currentScene.illustration} 
                  style={{ width: '100%', height: 'auto', maxHeight: '90vh', objectFit: 'contain', mixBlendMode: 'multiply', filter: 'contrast(1.08)', transform: 'scale(1.15)' }} 
                />
              </motion.div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StoryEngine;
