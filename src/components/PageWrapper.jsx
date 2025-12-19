import { motion } from "framer-motion";

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}   // start faded down
      animate={{ opacity: 1, y: 0 }}    // fade in + move up
      exit={{ opacity: 0, y: -30 }}     // fade out + move up
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="min-h-screen"
    >
      {children}
    </motion.div>
  );
}

export default PageWrapper;
