import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '@/components/Footer';
import ScrollToTopButton from './ScrollToTopButton';
import Navbar from './Navbar';

const wipeVariants = {
  initial:  { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
  animate:  { clipPath: 'inset(0 0% 0 0)',   opacity: 1, transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] } },
  exit:     { clipPath: 'inset(0 0 0 100%)', opacity: 0, transition: { duration: 0.4,  ease: [0.4, 0, 0.2, 1] } },
};

const Layout = ({ children }) => {
  const location = useLocation();
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          variants={wipeVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="flex-1"
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <ScrollToTopButton />
      <Footer />
    </div>
  );
};

export default Layout;
