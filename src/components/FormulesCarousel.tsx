import React, { useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { X } from 'lucide-react';
import { useRef } from 'react';



const formules = [
  {
    id: 'vegi',
    nom: 'Formule VEGI',
    prix: '40,00€/personne',
    items: [
      'Assortiment fromage et ses mini pains focaccia',
      'Oeuf à la tonnato',
      'Plaque de pizza romana à la mozzarella',
      'Plaque de pizza romana à l’anchois',
      'Assortiment de légumes grillés',
      'Plateau de crudités, anchoïades',
      'Zippole : anchois et tomate mozzarella',
      'Mini bocconcino (riz aux légumes et mozzarella)',
    ],
    cote_sucre: [
      'Panna cotta aux fruits rouges et mangue',
      'Cannoli ricotta sucré, chocolat, pistache',
      'Plateau de fruit frais',
    ],
  },
  {
    id: 'golosa',
    nom: 'Formule GOLOSA',
    prix: '70,00€/personne',
    items: [
      'Mini burger italien',
      'Pizza romana sauce tomate jambon cru, mozzarella',
      'Pizza romana sauce tomate, anchois',
      'Focaccia garnie (charcuterie et légumes)',
      'Zippole (charcuterie, mozzarella et tomates anchois)',
      'Plancha charcuterie-fromage italien avec ses mini pains focaccia',
      'Planche de crudités',
      'Plateau d’arancini mix avec bocconcini',
    ],
    cote_sucre: [
      'Cannoli ricotta sucré, chocolat, pistache',
      'Panna cotta',
      'Tiramisu',
      'Géante corbeille de fruits frais',
    ],
  },
  {
    id: 'nonna',
    nom: 'Formule DELLA NONNA',
    prix: '35,00€/personne',
    items: [
      'Service à table avec serveur',
      'Choix de pâtes fraîches : rigatoni, spaghetti, torciglioni, tagliatelle, gnocchi',
      'Choix de raviolis : saumon, bolet, épinard, speck, mortadelle, 3 fromages',
      'Choix de sauce : Salsa con le polpette, Cremosa, Parmigiana, Vongole, Seppia',
      'Parmesan italien 24 mois d’affinage',
      'Option pimentée disponible',
    ],
    note:
      'Nos pâtes fraîches faites main et les raviolis sont faits dans notre laboratoire, à base de semoule de blé dur et d’œuf frais.',
  },
  {
    id: 'traiteur',
    nom: 'Service Traiteur',
    prix: 'Sur devis',
    items: [
      'Lasagnes (plateau 6 pers) : saumon-épinard, bœuf-mozza, aubergine ricotta',
      'Cannellonis (plateau 6 pers) : mêmes variantes que lasagnes',
      'Salade de pâtes fraîches (min. 5 pers)',
      'Zippole (5€/u) : charcuterie, mozzarella et tomates anchois',
      'Légumes farcis (5€/u) : poivron, aubergine, courgette',
      'Pâtes sauce tomate + boulettes de viande (25€/kg)',
    ],
  },
];

const prestationOptions = ['Formule VEGI', 'Formule GOLOSA', 'Formule DELLA NONNA', 'Service Traiteur', 'Autre'];

const FormulesCarousel: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    prestation: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePrestationSelect = (option: string) => {
    setFormData({ ...formData, prestation: option });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Formulaire envoyé:', formData);
    setShowModal(false);
  };

  const settings = {
    dots: false, // on gère les dots manuellement
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: false,
    adaptiveHeight: true,
    beforeChange: (_oldIndex: number, newIndex: number) => {
      setCurrentSlide(newIndex);
    },
  };
  
  const sliderRef = useRef<Slider | null>(null);
const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <section className="py-16 bg-[#f4f4f4]" id="formules">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-10 text-[#CD212A]">Nos Formules</h2>
        <div className="flex justify-center mb-6 space-x-2">
  {formules.map((_, index) => (
    <button
      key={index}
      onClick={() => sliderRef.current?.slickGoTo(index)}
      className={`w-3 h-3 rounded-full ${
        currentSlide === index ? 'bg-[#CD212A]' : 'bg-gray-300'
      }`}
    />
  ))}
</div>

        <Slider ref={sliderRef} {...settings} {...settings}>
          {formules.map((formule) => (
            <div key={formule.id} className="p-6">
              <div className="bg-gradient-to-br from-[#d0f0e0] to-[#ffe5e5] rounded-2xl p-8 max-w-3xl mx-auto text-center">
                <h3 className="text-2xl font-bold text-[#008C45] mb-4">{formule.nom}</h3>
                <p className="text-xl font-semibold text-gray-700 mb-6">{formule.prix}</p>
                <ul className="text-gray-600 mb-4 space-y-1 text-left">
                  {formule.items.map((item, i) => (
                    <li key={i}>🍴 {item}</li>
                  ))}
                </ul>

                {formule.cote_sucre && (
                  <>
                    <h4 className="text-lg font-semibold text-gray-800 mt-6 mb-2">🍰 Côté sucré</h4>
                    <ul className="text-gray-600 mb-6 space-y-1 text-left">
                      {formule.cote_sucre.map((sucre, i) => (
                        <li key={i}>🍰 {sucre}</li>
                      ))}
                    </ul>
                  </>
                )}

                {formule.note && (
                  <p className="text-sm italic text-gray-600 mt-2">{formule.note}</p>
                )}

                <button
                  onClick={() => {
                    setShowModal(true);
                    handlePrestationSelect(formule.nom);
                  }}
                  className="bg-[#CD212A] hover:bg-[#a0171f] text-white px-6 py-3 rounded-full font-medium shadow-lg transition duration-300 mt-6"
                >
                  📩 Demander un devis
                </button>
              </div>
            </div>
          ))}
        </Slider>

        {/* MODAL */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-2xl border border-[#008C45] max-w-3xl w-full relative space-y-6">
              <button
                className="absolute top-4 right-4 text-gray-500 hover:text-black"
                onClick={() => setShowModal(false)}
              >
                <X size={24} />
              </button>

              <h3 className="text-2xl font-bold text-center text-[#008C45]">Demande de devis</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1">Nom complet</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#008C45]"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1">Adresse email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#008C45]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-1">Numéro de téléphone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-[#008C45]"
                  />
                </div>
                <div>
                  <label htmlFor="prestation" className="block text-sm font-medium mb-1">Prestation souhaitée</label>
                  <select
                    id="prestation"
                    name="prestation"
                    value={formData.prestation}
                    onChange={(e) => handlePrestationSelect(e.target.value)}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-[#008C45] focus:ring-2 focus:ring-[#008C45]"
                  >
                    <option value="" disabled>
                      Choisissez une prestation
                    </option>
                    {prestationOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-1">Message / détails (optionnel)</label>
                  <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#008C45]" ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#CD212A] hover:bg-[#a0171f] text-white py-3 rounded-full font-semibold transition"
                >
                  Envoyer la demande
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FormulesCarousel;