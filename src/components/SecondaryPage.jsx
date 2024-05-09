import { Helmet } from 'react-helmet-async'
import Footer from '../components/Footer'
import SwipeCarousel from './SwipeCarousel'
import { motion } from 'framer-motion'

const SecondaryPage = (data) => {
  window.scrollTo(0, 0)
  return (
    <>
      <Helmet>
        <title>Fermetures Sans-souci - {data.helmet.title}</title>
        <meta name="description" content={data.helmet.description} />
        <meta name="keywords" content={data.helmet.keywords} />
      </Helmet>
      <div className='mt-36 mb-10'>
        <motion.h2
          className='text-xl text-white sm:text-3xl md:text-5xl w-max mx-auto skew-x-12'
          aria-label={data.title}
        >
          {data.title}
        </motion.h2>
        <hr className='border-b-px border-indigo-600 w-24 md:w-32 mt-3 m-auto mb-14' aria-label="Divider" />
        <SwipeCarousel images={data.images.map(el => el.filename)} />
        <p>{data.description}</p>
        {/* <TextSection
          id={data.textSection.id}
          title={data.textSection.title}
          text={data.textSection.text}
        /> */}
      </div>
      <Footer />
    </>
  )
}

export default SecondaryPage
