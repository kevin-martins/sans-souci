import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { getDiffYear, imagePath } from '../helpers/helpers'
import CheckedList from './CheckedList'

const HeroImageScroll = () => {
  const wrapperRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: wrapperRef
  })
  const scale = useTransform(scrollYProgress, [0, .8], ['0.4', '1'])
  const y = useTransform(scrollYProgress, [0, .8], ['-300px', '0px'])
  const scaleTitle = useTransform(scrollYProgress, [.2, .4], ['1', '.4'])
  const opacityTitle = useTransform(scrollYProgress, [.2, .5], ['1', '0'])
  return (
    <motion.section ref={wrapperRef} className="h-[200vh]">
      <div className="h-[calc(100vh_-_80px)] sticky top-20 z-0 grid grid-cols-3 grid-rows-3 gap-4 p-4 overflow-hidden">
        <motion.div
          style={{
            scale: scaleTitle,
            opacity: opacityTitle
          }}
          className="absolute px-8 w-full h-screen z-20 flex flex-col items-center justify-center"
        >
          <h1 className="text-white text-5xl md:text-9xl font-bold text-center max-w-3xl">Fermetures Sans-souci</h1>
          <p className="text-white text-sm md:text-base text-center max-w-xl mb-2 mt-4">Votre professionnel de la fermeture en Essonnes. Expert depuis {getDiffYear(1998)}, n'hésitez plus.</p>
          <CheckedList />
        </motion.div>
        <motion.img
          src={imagePath('images/velux_3')}
          alt=''
          style={{ scale }}
          loading="lazy"
          className="col-span-2 relative z-10 object-cover origin-top-left w-full h-full"
        />
        <motion.img
          src={imagePath('images/volet_roulant_3')}
          alt=''
          style={{ scale }}
          loading="lazy"
          className="row-span-2 relative z-10 object-cover origin-top-right w-full h-full"
        />
        <motion.img
          src={imagePath('images/velux_1')}
          alt=''
          style={{ scale }}
          loading="lazy"
          className="row-span-2 relative z-10 object-cover origin-bottom-left w-full h-full"
        />
        <motion.img
          src={imagePath('logo')}
          alt=''
          style={{ scale, y }}
          loading="lazy"
          className="relative z-10 object-top object-cover w-full h-full"
        />
        <motion.img
          src={imagePath('images/veranda_2')}
          alt=''
          style={{ scale }}
          loading="lazy"
          className="relative z-10 object-cover origin-bottom-left w-full h-full"
        />
        <motion.img
          src={imagePath('images/store_3')}
          alt=''
          style={{ scale }}
          loading="lazy"
          className="relative z-10 object-cover origin-bottom-right w-full h-full"
        />
      </div>
    </motion.section>
  )
}

export default HeroImageScroll
