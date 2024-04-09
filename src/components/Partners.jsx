import React, { useRef, useState } from 'react';
import partners from '../constants/partners';
import { motion, useInView } from 'framer-motion';
import { imagePath } from '../helpers/helpers';

const imgVariants = {
  open: {
    transform: 'translateX()',
    delay: '5s'
  }
};

const PartnersList = ({ isReversed }) => {
  const [data, setData] = useState([ ...partners ]);

  return (
    <>
      {(isReversed ? data.reverse() : data).map((partner, i) => (
        <motion.img
          key={i}
          src={imagePath(partner.filename, 'logos', 'svg')}
          alt={partner.alt}
          width={125}
          variants={imgVariants}
          animate='open'
          className='w-content m-auto'
        />
      ))}
    </>
  );
};

const Partners = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false });

  return (
    <motion.div
      ref={ref}
      className='flex flex-row max-w-3xl flex-wrap gap-1 mx-auto pt-8'
    >
      {/* <div className='flex flex-row flew-wrap gap-3 mx-auto'> */}
        <PartnersList isReversed={false} />
        {/* <PartnersList isReversed={false} /> */}
      {/* </div> */}
      {/* <div className='flex flex-row gap-3 mx-auto'>
        <PartnersList isReversed={true} />
        <PartnersList isReversed={true} />
      </div> */}
    </motion.div>
  );
};

export default Partners;
