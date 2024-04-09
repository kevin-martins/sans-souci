import React from 'react';
import { Helmet } from 'react-helmet-async';
import TextSection from './TextSection';
import ImageSlider from './ImageSlider';
import Footer from '../components/Footer';

const SecondaryPage = ({ helmet, textSection, data }) => {
  return (
    <>
      <Helmet>
        <title>Fermeture Sans Souci - {helmet.title}</title>
        <meta name="description" content={helmet.description} />
      </Helmet>
      <div className='mt-36 mb-10'>
        {/* <h1>Découvrez nos solutions domotique</h1> */}
        <TextSection
          id={textSection.id}
          title={textSection.title}
          text={textSection.text}
        />
        <div className="bg-white h-[600px] max-w-6xl mx-auto overflow-hidden">
          <ImageSlider images={data.map(el => el.filename)} alts={data.map(el => el.alt)} />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SecondaryPage;
