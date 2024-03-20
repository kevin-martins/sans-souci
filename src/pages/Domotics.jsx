import React, { useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, useInView } from 'framer-motion'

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
}

const SlideText = ({ id, title, text }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false })
  return (
    <motion.section
      ref={ref}
      id={id}
      variants={sectionVariants}
      animate={isInView ? 'open' : 'close'}
      className='w-full mt-12 pb-10'
    >
      <h2 className='text-3xl md:text-5xl w-max mx-auto skew-x-12'>
        {title}
      </h2>
      <div className='bg-indigo-600 w-24 md:w-32 mt-3 m-auto h-[.3px]' />
      <p className='text-slate-400 mt-8 md:max-w-5xl px-12 text-sm md:text-lg mx-auto text-justify'>
        {text}
      </p>
    </motion.section>
  )
}

const Domotics = () => {
  return (
    <>
      <Helmet>
        <title>Fermeture Sans Souci - Nos solutions domotiques</title>
        <meta name="description" content="Découvrez nos solutions domotiques pour rendre votre maison plus confortable, sécurisée et efficace. Explorez notre gamme de produits innovants, des volets roulants aux systèmes d'automatisation, conçus pour simplifier votre quotidien et améliorer votre qualité de vie." />
      </Helmet>
      <div>
        <SlideText
          id='domotics'
          title='Solutions domotiques'
          text="Découvrez notre expertise en domotique et explorez les solutions innovantes 
            que nous proposons pour rendre votre maison plus intelligente et plus confortable. 
            En collaboration avec nos partenaires spécialisés, nous vous offrons des produits 
            et des services de pointe pour automatiser vos tâches quotidiennes, améliorer la 
            sécurité de votre domicile et optimiser votre consommation d'énergie. Avec des 
            garanties incluses pouvant s'étendre sur plus de 10 ans, nous nous engageons à 
            vous fournir le meilleur rapport qualité-prix et une tranquillité d'esprit totale."
        />
      </div>
    </>
  )
}

export default Domotics
