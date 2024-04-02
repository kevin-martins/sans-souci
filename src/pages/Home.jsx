import React from 'react';
import MovingCard from '../components/MovingCard';
import Footer from '../components/Footer';
import ScrollContent from '../components/ScrollContent';
import Partners from '../components/Partners';
import TextSection from '../components/TextSection';
import Reviews from '../components/Reviews';
import HomeCard from '../components/HomeCard';
import { RiCheckLine } from 'react-icons/ri';
import { Helmet } from 'react-helmet-async';
import FAQs from '../components/FAQs';
import { motion } from 'framer-motion';
import { getDiffYear } from '../helpers/helpers';

const data = [
  {
    text: "Devis gratuit 100% gratuit !",
  },
  {
    text: "Installation et paramétrage d'alarmes et de systèmes domotiques",
  },
  {
    text: "Remplacement de vitres et vitrines",
  },
  {
    text: "Pose, réglage et réparation de store et volet roulant",
  },
  {
    text: "Intervention en urgence 24/24",
  }
];

const infoVariants = {
  hidden: { y: -30, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

const Elements = (d) => {
  return (
    <motion.li
      variants={infoVariants}
      className="flex flex-row gap-[.5px]"
    >
      <RiCheckLine fill='green' className='my-auto' size={20} />
      <p>{d.text}</p>
    </motion.li>
  );
};

const wrapperVariants = {
  show: {
    transition: { staggerChildren: 0.25 }
  }
};

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Fermeture Sans Souci - Votre professionnel de la fermeture en Essonnes</title>
        <meta name="description" content="Devis gratuit 100% gratuit ! Installation et paramétrage d'alarmes et de systèmes domotiques. Remplacement de vitres et vitrines. Pose, réglage et réparation de store et volet roulant. Intervention en urgence 24/24." />
      </Helmet>
      <div className="grid lg:grid-cols-2 h-screen place-content-center lg:px-4 lg:py-20 px-2">
        <section className='lg:m-auto'>
          <h1 className='md:text-3xl text-2xl scale-y-125'>Fermeture Sans Souci,</h1>
          <h2 className='md:text-xl text-sm'>Votre professionnel de la fermeture en Essonnes</h2>
          <motion.ul
            variants={wrapperVariants}
            initial='hidden'
            animate='show'
            className='flex flex-col z-10 text-slate-200 md:text-base text-xs'
          >
            {data.map((d, i) => (
              <Elements key={i} {...d} />
            ))}
          </motion.ul>
        </section>
        <MovingCard>
          <HomeCard />
        </MovingCard>
      </div>
      <TextSection
        id='company'
        title="Fermeture Sans-Souci"
        text={`Votre spécialiste de la fermeture en Essonne ! 
          Confiez-nous votre projet et profitez de nos ${getDiffYear(1998)} années d'expériences 
          pour assurer l'accomplissement de votre projet.
          Forts de notre expérience dans la fermeture, la motorisation et les systèmes de sécurité
          , nous vous garantissons une prestations soignées réalisées dans le respect des 
          délais pour vous apporter entière satisfaction. Nous sommes à votre écoute !`}
      />
      <ScrollContent />
      <TextSection
        id='partners'
        title='Nos Partenaires'
        text="Voici un aperçu des entreprises avec lesquelles nous collaborons, chacune étant 
          un expert reconnu dans son domaine respectif. Elles s'engagent à offrir le meilleur 
          rapport qualité-prix, soutenu par des garanties inclus pouvant s'étendre sur plus de 10 ans."
      />
      <Partners />
      <Reviews />
      <FAQs />
      <Footer />
    </>
  );
};

export default Home;
