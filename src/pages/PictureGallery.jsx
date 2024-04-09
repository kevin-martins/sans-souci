import React from 'react';
import galeryImages from '../constants/galery-pictures';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { imagePath } from '../helpers/helpers';

const wrapperVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const imageVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1 }
};

const PictureGallery = () => {
  window.scrollTo({ top: 0 });
  return (
    <>
      <Helmet>
        <title>Fermeture Sans Souci - Votre professionnel de la fermeture en Essonnes</title>
        <meta name="description" content="Voici nos réalisations ! Faites le choix de nos prochains travaux parmis notre grande gamme de partenaires." />
      </Helmet>
      <div className='pt-20 px-20'>
        {galeryImages.map((content, i) => (
          <div key={i} className='p-10'>
            <h1>{content.name}</h1>
            <motion.div
              variants={wrapperVariants}
              initial='hidden'
              animate='show'
              className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'
            >
              {content.images.map((img, i) => (
                <motion.img
                  key={i}
                  variants={imageVariants}
                  src={imagePath(img.filename)}
                  alt={img.alt}
                  className='hover:rounded-lg ease-in-out transition-all duration-500 scale-95 hover:scale-105'
                />
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </>
  );
};

export default PictureGallery;
