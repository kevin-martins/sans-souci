import galeryImages, { ImageType } from "./galery-pictures";

const secondaryPageData = [
  {
    name: 'domotique',
    data: {
      helmet: {
        title: "Domotique",
        description: "Découvrez nos solutions domotiques pour rendre votre maison plus intelligente et connectée. Contrôlez vos équipements électriques, de sécurité et de confort à distance, pour une vie quotidienne plus facile et plus sécurisée."
      },
      textSection: {
        id: "domotique",
        title: "Domotique",
        text: "Transformez votre maison en maison connectée avec notre gamme de solutions domotiques. Contrôlez l'éclairage, le chauffage, les volets et bien plus encore depuis votre smartphone ou votre tablette. Profitez d'une vie plus confortable, sécurisée et économe en énergie grâce à la domotique."
      },
      images: galeryImages.find(element => element.type === ImageType.DOMOTIQUE).images
    }
  },
  {
    name: 'fenetre',
    data: {
      helmet: {
        title: "Fenêtres",
        description: "Découvrez nos solutions de fenêtres pour améliorer l'esthétique, l'isolation et la sécurité de votre maison. Choisissez parmi une variété de matériaux et de styles pour répondre à vos besoins spécifiques en matière de design et de performance."
      },
      textSection: {
        id: "fenetre",
        title: "Fenêtres",
        text: "Explorez notre gamme de fenêtres pour votre maison. Des fenêtres en PVC aux fenêtres en aluminium, nous offrons une variété de styles et de matériaux pour répondre à vos besoins en matière d'esthétique, d'isolation et de sécurité. Profitez d'une luminosité naturelle et d'une isolation thermique optimale avec nos solutions de fenêtres."
      },
      images: galeryImages.find(element => element.type === ImageType.FENETRE).images
    }
  },
  {
    name: 'alarme',
    data: {
      helmet: {
        title: "Systèmes d'Alarme",
        description: "Découvrez nos systèmes d'alarme pour protéger votre maison et votre famille contre les intrusions et les cambriolages. Profitez d'une tranquillité d'esprit totale grâce à nos solutions de sécurité fiables et faciles à utiliser."
      },
      textSection: {
        id: "alarme",
        title: "Systèmes d'Alarme",
        text: "Protégez votre maison avec nos systèmes d'alarme de pointe. Nos solutions de sécurité intelligentes vous avertissent en cas d'intrusion et vous permettent de réagir rapidement en cas d'urgence. Avec des fonctionnalités telles que la détection de mouvement, la surveillance vidéo et le contrôle à distance, vous pouvez dormir tranquille en sachant que votre maison est sécurisée."
      },
      images: galeryImages.find(element => element.type === ImageType.ALARME).images
    }
  },
  // {
  //   name: 'alarme-maison',
  //   data: {
  //     helmet: {
  //       title: "Alarme pour la Maison",
  //       description: "Découvrez nos solutions d'alarme pour protéger votre maison et assurer la sécurité de votre famille. Avec nos systèmes d'alarme intelligents et fiables, vous pouvez dormir sur vos deux oreilles en sachant que votre domicile est sécurisé contre les intrusions et les dangers potentiels."
  //     },
  //     textSection: {
  //       id: "alarme-maison",
  //       title: "Alarme pour la Maison",
  //       text: "Protégez votre maison et votre famille avec nos solutions d'alarme sur mesure. Grâce à nos systèmes de détection avancés et à nos dispositifs de surveillance connectés, vous pouvez détecter et prévenir les intrusions et les incidents domestiques, où que vous soyez. Dormez tranquille en sachant que votre foyer est protégé 24 heures sur 24, 7 jours sur 7."
  //     },
  //     images: galeryImages.find(element => element.type === ImageType.ALARMEMAISON).images
  //   }
  // },
  {
    name: 'volet-roulant-solaire',
    data: {
      helmet: {
        title: "Volets Roulants Solaires",
        description: "Découvrez nos volets roulants solaires pour une maison plus écologique et économe en énergie. Profitez d'une solution de protection solaire durable et respectueuse de l'environnement pour votre maison."
      },
      textSection: {
        id: "volet-roulant-solaire",
        title: "Volets Roulants Solaires",
        text: "Optez pour nos volets roulants solaires et profitez d'une solution économe en énergie pour votre maison. Nos volets solaires sont équipés de panneaux photovoltaïques intégrés qui captent l'énergie du soleil pour alimenter le moteur du volet. Réduisez votre consommation d'électricité tout en bénéficiant d'une protection solaire efficace et d'un confort optimal."
      },
      images: galeryImages.find(element => element.type === ImageType.VOLETSOLAIRE).images
    }
  },
  // {
  //   name: 'volet-roulant-electrique',
  //   data: {
  //     helmet: {
  //       title: "Volets Roulants Électriques",
  //       description: "Découvrez nos volets roulants électriques pour un confort d'utilisation optimal. Contrôlez vos volets à distance avec une simple pression sur un bouton et profitez d'un quotidien plus pratique et plus sécurisé."
  //     },
  //     textSection: {
  //       id: "volet-roulant-electrique",
  //       title: "Volets Roulants Électriques",
  //       text: "Simplifiez-vous la vie avec nos volets roulants électriques. Grâce à leur système de motorisation intégré, nos volets électriques s'ouvrent et se ferment en toute simplicité, d'un simple geste sur votre télécommande. Profitez d'un confort optimal et d'une sécurité renforcée grâce à nos volets électriques."
  //     },
  //     images: galeryImages.find(element => element.type === ImageType.VOLETELECTRIQUE).images
  //   }
  // },
  {
    name: 'volet-roulant',
    data: {
      helmet: {
        title: "Nos volets roulants sur mesure",
        description: "Découvrez nos volets roulants sur mesure pour plus de confort, de sécurité et d'efficacité énergétique. Fabriqués avec des matériaux de haute qualité et équipés de fonctionnalités avancées, nos volets roulants offrent une solution de qualité pour votre maison."
      },
      textSection: {
        id: "volet-roulant",
        title: "Volets roulants",
        text: "Explorez notre gamme de volets roulants sur mesure conçus pour répondre à vos besoins spécifiques. Que vous recherchiez une meilleure isolation thermique, une obscurité totale ou une protection contre les intrusions, nos volets roulants offrent polyvalence et performance."
      },
      images: galeryImages.find(element => element.type === ImageType.VOLETROULANT).images
    }
  },
  // {
  //   name: 'fenetre-pvc',
  //   data: {
  //     helmet: {
  //       title: "Fenêtres PVC",
  //       description: "Découvrez nos fenêtres en PVC pour une maison plus confortable et plus économe en énergie. Profitez d'une isolation thermique et phonique optimale, ainsi que d'un entretien facile et durable, avec nos fenêtres PVC de haute qualité."
  //     },
  //     textSection: {
  //       id: "fenetre-pvc",
  //       title: "Fenêtres PVC",
  //       text: "Optez pour nos fenêtres en PVC et profitez d'une solution économique et performante pour votre maison. Nos fenêtres PVC offrent une excellente isolation thermique et acoustique, vous permettant de réduire votre consommation d'énergie tout en bénéficiant d'un confort optimal. Faciles à entretenir et durables, nos fenêtres PVC sont un choix judicieux pour toute habitation."
  //     },
  //     images: galeryImages.find(element => element.type === ImageType.FENETREPVC).images
  //   }
  // },
  {
    name: 'pergola',
    data: {
      helmet: {
        title: "Nos pergolas",
        description: "Découvrez nos solutions de pergolas pour créer des espaces extérieurs élégants et fonctionnels. Profitez d'une gamme de pergolas sur mesure, conçues pour offrir ombre, abri et style à votre jardin, terrasse ou patio."
      },
      textSection: {
        id: "pergola",
        title: "Pergolas",
        text: "Explorez notre sélection de pergolas conçues pour créer des espaces de vie extérieurs confortables et accueillants. Que vous recherchiez une pergola autoportée, adossée ou bioclimatique, nous avons des options adaptées à chaque style et besoin. Nos pergolas sont fabriquées avec des matériaux durables pour résister aux intempéries et offrir une longue durabilité."
      },
      images: galeryImages.find(element => element.type === ImageType.PERGOLA).images
    }
  },
  {
    name: 'porte-garage',
    data: {
      helmet: {
        title: "Nos portes de garage",
        description: "Découvrez nos solutions de portes de garage pour sécuriser et embellir votre propriété. Profitez d'une gamme variée de portes de garage de haute qualité, allant des portes sectionnelles aux portes basculantes, pour répondre à vos besoins spécifiques en matière de sécurité et de design."
      },
      textSection: {
        id: "porte-garage",
        title: "Portes de garage",
        text: "Explorez notre sélection de portes de garage conçues pour offrir sécurité, commodité et esthétique à votre maison. Que vous recherchiez une porte de garage robuste pour protéger vos véhicules ou une porte de garage élégante pour améliorer l'aspect extérieur de votre propriété, nous avons des options adaptées à chaque style et budget."
      },
      images: galeryImages.find(element => element.type === ImageType.PORTEGARAGE).images
    }
  },
  {
    name: 'digicode',
    data: {
      helmet: {
        title: "Nos digicodes",
        description: "Découvrez nos solutions de digicodes pour sécuriser l'accès à votre propriété de manière pratique et efficace. Profitez d'une gamme de digicodes de haute qualité, faciles à installer et à utiliser, pour contrôler l'entrée et la sortie de votre domicile ou de votre entreprise."
      },
      textSection: {
        id: "digicode",
        title: "Digicodes",
        text: "Explorez notre sélection de digicodes conçus pour offrir une sécurité accrue et une gestion simplifiée des accès à votre propriété. Nos digicodes sont dotés de fonctionnalités avancées telles que la programmation horaire, les codes temporaires et les alertes d'intrusion, pour vous offrir une tranquillité d'esprit totale."
      },
      images: galeryImages.find(element => element.type === ImageType.DIGICODE).images
    }
  },

  {
    name: 'veranda',
    data: {
      helmet: {
        title: "Nos vérandas sur mesure",
        description: "Découvrez nos vérandas sur mesure pour agrandir votre espace de vie et profiter de la lumière naturelle toute l'année. Avec des designs modernes et des matériaux de haute qualité, nos vérandas offrent confort, esthétique et durabilité."
      },
      textSection: {
        id: "veranda",
        title: "Vérandas",
        text: "Explorez notre gamme de vérandas sur mesure conçues pour répondre à vos besoins spécifiques. Que vous recherchiez une pièce supplémentaire pour votre maison ou un espace de détente lumineux, nos vérandas offrent polyvalence et élégance."
      },
      images: galeryImages.find(element => element.type === ImageType.PERGOLA).images
    }
  },
  {
    name: 'porte-entree',
    data: {
      helmet: {
        title: "Nos portes d'entrée",
        description: "Découvrez nos portes d'entrée haut de gamme pour ajouter du style et de la sécurité à votre maison. Avec une gamme de designs et de finitions disponibles, nos portes d'entrée sur mesure s'adaptent à tous les styles architecturaux."
      },
      textSection: {
        id: "porte-entree",
        title: "Portes d'entrée",
        text: "Trouvez la porte d'entrée parfaite pour votre maison parmi notre sélection de modèles haut de gamme. Avec des matériaux durables et des options de sécurité avancées, nos portes d'entrée offrent à la fois style et tranquillité d'esprit."
      },
      images: galeryImages.find(element => element.type === ImageType.PORTEENTREE).images
    }
  },
  {
    name: 'portail',
    data: {
      helmet: {
        title: "Nos portails électriques",
        description: "Découvrez nos portails électriques pour allier praticité, sécurité et esthétique. Avec des systèmes d'ouverture automatique et des matériaux de haute qualité, nos portails offrent confort et tranquillité d'esprit."
      },
      textSection: {
        id: "portail",
        title: "Portails",
        text: "Explorez notre sélection de portails électriques pour sécuriser votre propriété avec style. Disponibles dans une variété de designs et de finitions, nos portails offrent à la fois fonctionnalité et élégance."
      },
      images: galeryImages.find(element => element.type === ImageType.PORTAIL).images
    }
  },
  {
    name: 'store',
    data: {
      helmet: {
        title: "Nos stores extérieurs et intérieurs",
        description: "Découvrez nos stores extérieurs et intérieurs pour contrôler la lumière, protéger votre intimité et ajouter du style à votre espace. Avec une variété de modèles et de fonctionnalités disponibles, nos stores offrent à la fois esthétique et fonctionnalité."
      },
      textSection: {
        id: "store",
        title: "Stores",
        text: "Trouvez le store parfait pour votre maison parmi notre sélection de modèles haut de gamme. Que vous recherchiez un store banne pour votre terrasse, un store vénitien pour votre salon ou un store enrouleur pour votre chambre, nous avons des solutions pour tous les besoins."
      },
      images: galeryImages.find(element => element.type === ImageType.STORE).images
    }
  },
  {
    name: 'vitrine',
    data: {
      helmet: {
        title: "Vitrines pour magasins et commerces",
        description: "Découvrez nos vitrines pour magasins et commerces pour attirer l'attention, présenter vos produits et améliorer l'expérience d'achat de vos clients. Avec des designs personnalisables et des options d'éclairage, nos vitrines offrent un moyen efficace de mettre en valeur votre marchandise."
      },
      textSection: {
        id: "vitrine",
        title: "Vitrines",
        text: "Explorez notre gamme de vitrines pour magasins et commerces conçues pour répondre à vos besoins d'exposition. Que vous ayez besoin d'une vitrine réfrigérée pour vos produits alimentaires ou d'une vitrine d'exposition pour vos articles de mode, nous avons des solutions pour tous les types de marchandises."
      },
      images: galeryImages.find(element => element.type === ImageType.VITRINE).images
    }
  }
];

export default secondaryPageData;
