import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Feather } from 'lucide-react';
import storyData from '../data/story.json';

const StoryEngine = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentScene = storyData.scenes[sceneIndex];

  const handleOpenCover = () => {
    setShowSplash(false);
  };

  const handleNext = () => {
    // If the reader is on Scene 32 (which is index 31 in the zero-indexed array)
    if (sceneIndex === 31) {
      setIsTransitioning(true);
      setTimeout(() => {
        setSceneIndex(32); // Advance cleanly to Scene 33 (index 32)
        setIsTransitioning(false);
      }, 2000);
    } else if (sceneIndex < storyData.scenes.length - 1) {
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
  }, [showSplash, sceneIndex, isTransitioning]); // Fixed variable reference here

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
                  Scene {parseInt(currentScene.id.replace('scene_', ''), 10)}: {currentScene.act}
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
                  const sceneNumber = parseInt(currentScene.id.replace('scene_', ''), 10);
                  const correctSrc = `/assets/Scene ${sceneNumber}.png`;
                  return (
                    <motion.img 
                      src={correctSrc} 
                      alt={currentScene.illustration} 
                      style={{ width: '100%', height: 'auto', maxHeight: '90vh', objectFit: 'contain', mixBlendMode: 'multiply', filter: 'contrast(1.08)', transform: 'scale(1.15)' }} 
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
