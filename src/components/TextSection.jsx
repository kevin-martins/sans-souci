import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const sectionVariants = {
  open: {
    transform: 'translateY(0)',
    opacity: 1,
    transition: "all 0.7s cubic-bezier(0.17, 0.55, 0.55, 1)"
  },
  close: {
    transform: 'translateY(100px)',
    opacity: 0
  }
};

export const TextSection = ({ id, title, text, ariaTitle, ariaText }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false });
  return (
    <motion.section
      ref={ref}
      id={id}
      variants={sectionVariants}
      animate={isInView ? 'open' : 'close'}
      className='w-full mt-12 pb-10'
    >
      <h1 className='text-xl sm:text-3xl md:text-5xl w-max mx-auto skew-x-12' aria-label={ariaTitle}>
        {title}
      </h1>
      <div className='bg-indigo-600 w-24 md:w-32 mt-3 m-auto h-[.3px]' role="separator" aria-label="Divider" />
      <p className='text-slate-300 mt-8 md:max-w-5xl px-12 text-sm md:text-lg mx-auto text-justify' aria-label={ariaText}>
        {text}
      </p>
    </motion.section>
  );
};

export default TextSection;
