import React from 'react';
import { Helmet } from 'react-helmet-async';
import TextSection from './TextSection';
import ImageSlider from './ImageSlider';
import Footer from '../components/Footer';

const SecondaryPage = (data) => {
  return (
    <>
      <Helmet>
        <title>Fermeture Sans Souci - {data.helmet.title}</title>
        <meta name="description" content={data.helmet.description} />
      </Helmet>
      <div className='mt-36 mb-10'>
        <TextSection
          id={data.textSection.id}
          title={data.textSection.title}
          text={data.textSection.text}
        />
        <div className="bg-white h-[600px] max-w-6xl mx-auto overflow-hidden">
          <ImageSlider images={data.images.map(el => el.filename)} alts={data.images.map(el => el.alt)} />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SecondaryPage;
