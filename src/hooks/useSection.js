import { useLocation } from 'react-router-dom';
import { sections, getSectionId } from '../config/sections';

/**
 * The section of the page on screen (see src/config/sections.js),
 * or null on the choice page at /.
 */
export const useSection = () => {
  const { pathname } = useLocation();
  const id = getSectionId(pathname);
  return id ? sections[id] : null;
};
