import React from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const formules = [
    {
      id: 'vegi',
      nom: 'Formule VEGI',
      prix: '40,00€/personne',
      image: '/images/formule-vegi.jpg',
      items: [
        "Assortiment fromage et ses mini pains focaccia",
        "Oeuf à la tonnato",
        "Plaque de pizza romana à la mozzarella",
        "Plaque de pizza romana à l’anchois",
        "Assortiment de légumes grillés",
        "Plateau de crudités, anchoïades",
        "Zippole : anchois et tomate mozzarella",
        "Mini bocconcino (riz aux légumes et mozzarella)"
      ],
      cote_sucre: [
        "Panna cotta aux fruits rouges et mangue",
        "Cannoli ricotta sucré, chocolat, pistache",
        "Plateau de fruit frais"
      ]
    },
    {
      id: 'golosa',
      nom: 'Formule GOLOSA',
      prix: '70,00€/personne',
      image: '/images/formule-golosa.jpg',
      items: [
        "Mini burger italien",
        "Pizza romana sauce tomate jambon cru, mozzarella",
        "Pizza romana sauce tomate, anchois",
        "Focaccia garnie (charcuterie et légumes)",
        "Zippole (charcuterie, mozzarella et tomates anchois)",
        "Plancha charcuterie-fromage italien avec ses mini pains focaccia",
        "Planche de crudités",
        "Plateau d’arancini mix avec bocconcini"
      ],
      cote_sucre: [
        "Cannoli ricotta sucré, chocolat, pistache",
        "Panna cotta",
        "Tiramisu",
        "Géante corbeille de fruits frais"
      ]
    },
    {
      id: 'nonna',
      nom: 'Formule della Nonna',
      prix: '35,00€/personne',
      image: '/images/formule-nonna.jpg',
      items: [
        "🍽️ Service à table avec serveur",
        "🧄 Choix de pâtes fraîches : rigatoni, spaghetti, torciglioni, tagliatelle, gnocchi",
        "🥟 Choix de ravioli : Saumon, Bolet, Épinard, Speck, Mortadelle, 3 fromages",
        "🍅 Choix de sauces : Salsa con le polpette, Parmigiana, Cremosa, Vongole, Seppia",
        "🧀 Inclus : Parmesan italien 24 mois",
        "🌶️ Option épicée disponible",
        "🔥 Option : Pâte à la meule flambée (grappa, morille, truffe sur devis)"
      ],
      cote_sucre: [
        "Panna cotta",
        "Tiramisu",
        "Plateau de fruits"
      ],
      note: "Nos pâtes fraîches et raviolis sont faits main dans notre laboratoire à base de semoule de blé dur et œuf frais."
    },
    {
      id: 'traiteur',
      nom: 'Service Traiteur',
      prix: 'Sur demande',
      image: '/images/traiteur.jpg',
      items: [
        "🧀 Lasagnes (60,00€/plateau 6 pers) : Saumon-épinard, Bœuf-mozza, Aubergine ricotta",
        "🍝 Cannellonis (70,00€/plateau 6 pers) : mêmes variantes que les lasagnes",
        "🥗 Salade de pâtes fraîches (10,00€/pers, min 5) : artichaut, burrata, mozza, légumes frais",
        "🍢 Zippole (5,00€/u) : charcuterie, mozzarella, tomates, anchois",
        "🥒 Légumes farcis (5,00€/u) : poivron, courgette, aubergine (mozza, chapelure, tomate)",
        "🍝 Pâtes aux boulettes (25,00€/kg) : rigatoni ou torciglioni, sauce tomate, parmesan"
      ],
      cote_sucre: [
        "Desserts disponibles sur demande"
      ]
    }
  ];
  

const Formules = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section
      id="formules"
      ref={ref}
      className={`py-20 transition-opacity duration-700 bg-white ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#CD212A] text-white rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">🍽️</span>
            <span className="font-medium">Nos Formules</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Des formules généreuses pour tous les goûts
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Idéales pour vos événements, nos formules rassemblent le meilleur de la gastronomie italienne.
          </p>
        </div>

        {/* Grid des formules */}
        <div className="grid md:grid-cols-2 gap-10">
          {formules.map((formule) => (
            <div key={formule.id} className="bg-[#f9f9f9] rounded-2xl shadow-lg overflow-hidden flex flex-col hover:shadow-xl transition duration-300">
              {/* Image */}
              {formule.image && (
                <img
                  src={formule.image}
                  alt={formule.nom}
                  className="h-60 w-full object-cover"
                />
              )}

              {/* Contenu */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-2xl font-bold text-[#CD212A] mb-2">{formule.nom}</h3>
                <p className="text-gray-800 font-semibold mb-4">{formule.prix}</p>

                {/* Liste salée */}
                <ul className="text-gray-700 list-disc list-inside mb-4">
                  {formule.items.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>

                {/* Côté sucré */}
                <div className="mt-4">
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">🍰 Côté sucré</h4>
                  <ul className="text-gray-700 list-disc list-inside">
                    {formule.cote_sucre.map((dessert, index) => (
                      <li key={index}>{dessert}</li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="mt-auto pt-6">
                  <button
                    onClick={() => alert(`Formule ${formule.nom} sélectionnée`)}
                    className="bg-[#CD212A] hover:bg-[#a1111b] text-white px-6 py-3 rounded-full font-medium transition"
                  >
                    Demander un devis
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Formules;
