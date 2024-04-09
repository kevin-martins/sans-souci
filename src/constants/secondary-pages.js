import galeryImages, { ImageType } from "./galery-pictures";

const images = [
  "https://d33wubrfki0l68.cloudfront.net/dd23708ebc4053551bb33e18b7174e73b6e1710b/dea24/static/images/wallpapers/shared-colors@2x.png",
  "https://d33wubrfki0l68.cloudfront.net/49de349d12db851952c5556f3c637ca772745316/cfc56/static/images/wallpapers/bridge-02@2x.png",
  "https://d33wubrfki0l68.cloudfront.net/594de66469079c21fc54c14db0591305a1198dd6/3f4b1/static/images/wallpapers/bridge-01@2x.png"
];

const secondaryPageData = [
  {
    page: 'domotique',
    data: {
      helmet: {
        title: "Nos solutions domotiques",
        description: "Découvrez nos solutions domotiques pour rendre votre maison plus confortable, sécurisée et efficace. Explorez notre gamme de produits innovants, des volets roulants aux systèmes d'automatisation, conçus pour simplifier votre quotidien et améliorer votre qualité de vie."
      },
      textSection: {
        id: "domotics",
        title: "Solutions domotiques",
        text: "Découvrez notre expertise en domotique et explorez les solutions innovantes que nous proposons pour rendre votre maison plus intelligente et plus confortable. En collaboration avec nos partenaires spécialisés, nous vous offrons des produits et des services de pointe pour automatiser vos tâches quotidiennes, améliorer la sécurité de votre domicile et optimiser votre consommation d'énergie. Avec des garanties incluses pouvant s'étendre sur plus de 10 ans, nous nous engageons à vous fournir le meilleur rapport qualité-prix et une tranquillité d'esprit totale."
      },
      images: galeryImages.filter(element => element.type === ImageType.ENTRANCEDOOR).images
    }
  }
];

export default secondaryPageData;
