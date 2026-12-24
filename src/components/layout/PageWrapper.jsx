import { motion } from 'framer-motion';
import { pageVariants, pageTransition } from '../../config/motion';
import { useLanding } from '../../hooks/useLanding';

/**
 * PageWrapper component - Wraps pages with enter/exit animations. The landing page is already on
 * screen when the scripts arrive, so it has no enter animation (see useLanding).
 */
const PageWrapper = ({ children, className = '' }) => {
  const landing = useLanding();

  return (
    <motion.main
      initial={landing ? false : 'initial'}
      animate="enter"
      exit="exit"
      variants={pageVariants}
      transition={pageTransition}
      className={`min-h-screen ${className}`}
    >
      {children}
    </motion.main>
  );
};

export default PageWrapper;
