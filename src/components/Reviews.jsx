import React from 'react'
import { imagePath } from '../helpers/helpers';

const Star = ({ fill, i }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
      <mask id={`fillMask${fill}`}>
        <rect x="0" y="0" width={`${fill * 100}%`} height="100%" fill="#FFFFFF" />
        <rect x="0" y="0" width={`${(fill) * 100}%`} height="100%" fill="#FFFFFF" />
        <rect x={`${(fill) * 100}%`} y="0" width={`${(1 - fill) * 100}%`} height="100%" fill="#222222" />
      </mask>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="#FACC15" mask={`url(#fillMask${fill})`} />
    </svg>
  );
};

const CustomerReview = ({ rating, username, userProfile, publishedTime, feedback }) => {
  const calculateTimeSincePublished = (publishedTime) => {
    const currentTime = new Date();
    const reviewTime = new Date(publishedTime);
    const difference = Math.floor((currentTime - reviewTime) / (1000 * 60 * 60 * 24));
    switch (true) {
      case difference === 0: return "Aujourd'hui"
      case difference === 1: return "Il y a 1 jour"
      case difference < 7: return `Il y a ${difference} jours`
      case difference < 30:
        const weeks = Math.floor(difference / 7)
        return weeks === 1 ? 'Il y a une semaine' : `il y a ${weeks} semaines`
      case difference < 365:
        const months = Math.floor(difference / 30);
        return months === 1 ? 'Il y a 1 mois' : `Il y a ${months} mois`
      default:
        const years = Math.floor(difference / 365);
        return years === 1 ? 'Il y a 1 an' : `Il y a ${years} ans`;
    };
  };
  const formattedTime = calculateTimeSincePublished(publishedTime);

  const renderStars = (rating) => {
    const stars = [];
    const rest = rating - Math.floor(rating);
    for (let i = 0; i < 5; i++) {
      if (i < Math.floor(rating)) {
        stars.push(<Star key={i} fill={1} />);
      } else if  (i < Math.ceil(rating) && rest > 0) {
        stars.push(<Star key={i} fill={rest} />);
      } else {
        stars.push(<Star key={i} fill={0} />);
      };
    };
    return stars;
  };

  return (
    <div className="relative w-96 p-4 shadow-md transform hover:translate-x-1 hover:-translate-y-1 transition duration-300 bg-slate-900 rounded-lg">
      <div className="flex items-center mb-2">
        <img width={60} className="rounded-full mr-2" src={userProfile} alt="User Profile" loading='lazy' />
        <div className=''>
          <span className="block font-semibold text-lg mb-1">{username}</span>
          <span className="absolute top-4 right-4 text-sm text-slate-300">{formattedTime}</span>
          <div className="flex items-center mb-2">
            {renderStars(rating)}
          </div>
        </div>
      </div>
      <p className="text-sm text-slate-200">{feedback}</p>
    </div>
  );
};

const reviews = [
  {
    rating: 5,
    username: "Tom",
    userProfile: "",
    publishedTime: "2024-02-01T08:00:00Z",
    feedback: "Produit de qualité, tarif raisonnable,pose rapide et efficace, Mr Martins est très professionnel."
  },
  {
    rating: 5,
    username: "Lorraine Theodore",
    userProfile: "",
    publishedTime: "2021-02-01T08:00:00Z",
    feedback: "Mr Martins a effectué du très bon travail en changeant toutes les fenêtres de notre appartement. Je recommande."
  },
  {
    rating: 5,
    username: "S. Martins",
    userProfile: "",
    publishedTime: "2020-02-01T08:00:00Z",
    feedback: "Entreprise sérieuse et pose de matériel de qualité par une bonne équipe professionnelle. Excellent rapport qualité prix."
  },
  {
    rating: 5,
    username: "Bertrand Marin",
    userProfile: "",
    publishedTime: "2021-02-01T08:00:00Z",
    feedback: "Super professionnel ! Rapide, réactif, à l'écoute et super sympa."
  },
  {
    rating: 5,
    username: "Baptiste Cheio",
    userProfile: "",
    publishedTime: "2020-02-01T08:00:00Z",
    feedback: "Merci Mr. Martins de vôtre intervention. Je vous recommande sans hésitation 😊 …"
  },
  {
    rating: 5,
    username: "michele hermet",
    userProfile: "",
    publishedTime: "2024-02-01T08:00:00Z",
    feedback: "Travail soigné."
  },
];

const Reviews = () => {
  return (
    <section className="w-max flex gap-3 mx-auto">
      {reviews.sort(function(){ return 0.5 - Math.random() }).splice(0, 3).map((review, i) => (
        <CustomerReview
          key={i}
          rating={review.rating}
          username={review.username}
          userProfile={imagePath('veranda_1')}
          publishedTime={review.publishedTime}
          feedback={review.feedback}
        />
      ))}
    </section>
  );
};

export default Reviews;
