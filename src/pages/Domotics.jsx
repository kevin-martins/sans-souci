import React from 'react';
import SecondaryPage from '../components/SecondaryPage';
import galeryImages, { ImageType } from '../constants/galery-pictures';

const Domotics = () => {
  return (
    <SecondaryPage
      {...{
        helmet: {
          title: "Nos solutions domotiques",
          description: "Découvrez nos solutions domotiques pour rendre votre maison plus confortable, sécurisée et efficace. Explorez notre gamme de produits innovants, des volets roulants aux systèmes d'automatisation, conçus pour simplifier votre quotidien et améliorer votre qualité de vie."
        },
        textSection: {
          id: "domotics",
          title: "Solutions domotiques",
          text: "Découvrez notre expertise en domotique et explorez les solutions innovantes que nous proposons pour rendre votre maison plus intelligente et plus confortable. En collaboration avec nos partenaires spécialisés, nous vous offrons des produits et des services de pointe pour automatiser vos tâches quotidiennes, améliorer la sécurité de votre domicile et optimiser votre consommation d'énergie. Avec des garanties incluses pouvant s'étendre sur plus de 10 ans, nous nous engageons à vous fournir le meilleur rapport qualité-prix et une tranquillité d'esprit totale."
        },
        data: galeryImages.find(element => element.type === ImageType.FENETRE).images
      }}
    />
  );
};

export default Domotics;
