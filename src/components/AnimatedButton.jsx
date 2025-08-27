import { motion } from 'framer-motion';

export default function AnimatedButton({ children, className = '', ...props }) {
  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={`btn btn-primary ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
