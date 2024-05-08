import React from 'react';
import partners from '../constants/partners';
import { imagePath } from '../helpers/helpers';
import { motion } from 'framer-motion';

const SkillSlider = ({ direction, duration, children }) => {
  return (
    <div className='py-3 w-full text-white'>
      <div className='flex mx-5'>
        {Array.from({ length: 2 }).map((x) => (
          <motion.div
            key={x}
            animate={{ x: direction }}
            transition={{ ease: 'linear', repeat: Infinity, duration }}
            className='w-full flex gap-10 px-1'
          >
            {children}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

const Partners = () => {
  return (
    <div id='parteners' className='mx-auto min-w-96 rounded bg-slate-800/70 pb-10'>
      <SkillSlider direction={['1000%', '-100%']} duration={0}>
        <>
          {partners.map((partner, i) => (
            <img
              key={i}
              src={imagePath(partner.filename, 'logos', 'svg')}
              alt={partner.alt}
              width={150}
              className=''
            />
          ))}
        </>
      </SkillSlider>
      <SkillSlider direction={['100%', '0%']} duration={0}>
        {partners.map((partner, i) => (
          <img
            key={i}
            src={imagePath(partner.filename, 'logos', 'svg')}
            alt={partner.alt}
            width={150}
          />
        ))}
      </SkillSlider>
    </div>
  )
}

export default Partners;
