import React, { useState, useRef } from 'react';
import { Clock, Leaf, Star } from 'lucide-react';
import useScrollAnimation from '../hooks/useScrollAnimation'; // chemin selon ton arborescence

const Menu = ({ cart, addToCart, removeFromCart, showModal, setShowModal }) => {






  const [activeCategory, setActiveCategory] = useState('pates_fraiches');
  const ITEMS_PER_PAGE = 6;

  const [ref, isVisible] = useScrollAnimation(); // 👈 hook scroll



  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].clientX;
    handleSwipe();
  };

  const handleSwipe = () => {
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) {
      // swipe left → next
      if ((currentPage + 1) * ITEMS_PER_PAGE < menuItems[activeCategory].length) {
        setCurrentPage(currentPage + 1);
      }
    } else if (distance < -minSwipeDistance) {
      // swipe right → previous
      if (currentPage > 0) {
        setCurrentPage(currentPage - 1);
      }
    }
  };





  const categories = [
    { id: 'pates_fraiches', name: 'NOS PATES FRAICHES', icon: '🧀' },
    { id: 'saucesmaison', name: 'NOS SAUCES MAISON', icon: '🍝' },
    { id: 'dolce', name: 'DOLCE', icon: '🍖' },
    { id: 'specialites_italiennes', name: 'SPECIALITA ITALIANE', icon: '🍕' },
    { id: 'plats_chauffes', name: 'I NOSTRI PIATTI CALDI', icon: '🍰' }
  ];

  const menuItems = {
    pates_fraiches: [
      {
        name: 'Rigatoni, spaghetti, tagliatelle, torciglioni, pipe rigate',
        price: '11,00€/kg',
        description: 'Assortiment de pâtes fraîches artisanales.',
        image: '/images/pates.jpg',
        vegetarian: true,
        popular: false
      },
      {
        name: 'Gnocchi frais',
        price: '12,00€/kg',
        description: 'Gnocchis maison à base de pommes de terre.',
        image: '/images/gnocchi.jpg',
        vegetarian: true,
        popular: false
      },
      {
        name: 'Ravioli (brousse épinard, bolet, speck, bœuf, 3 fromages)',
        price: '23,00€/kg',
        description: 'Ravioli farcis avec différentes garnitures au choix.',
        image: '/images/ravioli.jpg',
        vegetarian: false,
        popular: false
      }
    ],
    saucesmaison: [
      { name: 'Bolet (champignon, morille, mascarpone)', price: '7,00€/2pers', description: 'Sauce aux champignons et mascarpone.', image: '/images/bolet.jpg', vegetarian: true, popular: false },
      { name: 'Bolognaise (bœuf, sauce tomate)', price: '7,00€/2pers', description: 'Classique sauce bolognaise maison.', image: '/images/bolognaise.jpg', vegetarian: false, popular: false },
      { name: 'Salsa (sauce tomate)', price: '5,00€/2pers', description: 'Sauce tomate italienne.', image: '/images/salsa.jpg', vegetarian: true, popular: false },
      { name: 'Pesto maison', price: '7,00€/2pers', description: 'Pesto au basilic frais.', image: '/images/pesto.jpg', vegetarian: true, popular: false },
      { name: 'Parmiggiana (sauce tomate, aubergine, parmesan)', price: '6,50€/2pers', description: 'Sauce aubergine et parmesan.', image: '/images/parmiggiana.jpg', vegetarian: true, popular: false },
      { name: 'L’alex (seiche, encre de seiche, sauce tomate)', price: '8,00€/2pers', description: 'Sauce à base de seiche et encre.', image: '/images/lalex.jpg', vegetarian: false, popular: false },
      { name: 'La curry (poulet, curry)', price: '7,00€/2pers', description: 'Sauce curry au poulet.', image: '/images/curry.jpg', vegetarian: false, popular: false },
      { name: 'La saumon (saumon frais, mascarpone)', price: '7,00€/2pers', description: 'Sauce au saumon frais et mascarpone.', image: '/images/saumon.jpg', vegetarian: false, popular: false },
      { name: 'La kev (mascarpone, gorgonzola, guanciale)', price: '7,50€/2pers', description: 'Sauce crémeuse au gorgonzola.', image: '/images/kev.jpg', vegetarian: false, popular: false },
      { name: 'La siciliana (anchois, sauce tomate, câpres, olive)', price: '6,00€/2pers', description: 'Sauce sicilienne riche et relevée.', image: '/images/siciliana.jpg', vegetarian: false, popular: false },
      { name: 'Tonnata (sauce tomate, olive, câpres, thon frais)', price: '8,00€/2pers', description: 'Sauce tomate au thon et câpres.', image: '/images/tonnata.jpg', vegetarian: false, popular: false },
      { name: 'L’arrabiata (sauce tomate, piment)', price: '5,50€/2pers', description: 'Sauce tomate épicée.', image: '/images/arrabiata.jpg', vegetarian: true, popular: false },
      { name: 'La l’aur (sauce tomate, ail, persil, olive)', price: '6,00€/2pers', description: 'Sauce parfumée à l’ail et au persil.', image: '/images/laur.jpg', vegetarian: true, popular: false },
      { name: 'La blanche (gorgonzola et mascarpone)', price: '6,00€/2pers', description: 'Sauce crémeuse au fromage.', image: '/images/blanche.jpg', vegetarian: true, popular: false },
      { name: 'La Eli (mascarpone, curry)', price: '5,00€/2pers', description: 'Sauce douce au curry.', image: '/images/eli.jpg', vegetarian: true, popular: false },
      { name: 'Crema de pistache', price: '7,00€/2pers', description: 'Crème onctueuse à la pistache.', image: '/images/pistache.jpg', vegetarian: true, popular: false },
      { name: 'Pesto de courgette', price: '7,00€/2pers', description: 'Variante de pesto aux courgettes.', image: '/images/courgette.jpg', vegetarian: true, popular: false }
    ],
    dolce: [
      { name: 'Panna cotta', price: '4,00€', description: 'Crème italienne à la vanille.', image: '/images/pannacotta.jpg', vegetarian: true, popular: false },
      { name: 'Budino', price: '5,00€', description: 'Flan onctueux italien.', image: '/images/budino.jpg', vegetarian: true, popular: false },
      { name: 'Tiramisu du jour', price: '4,00€', description: 'Tiramisu fait maison.', image: '/images/tiramisu.jpg', vegetarian: true, popular: false },
      { name: 'Cannoli nutella ou ricotta sucré', price: '5,00€', description: 'Pâtisserie croustillante fourrée.', image: '/images/cannoli.jpg', vegetarian: true, popular: false }
    ],
    specialites_italiennes: [
      { name: 'Arancini (gorgonzola speck / bœuf mozzarella / aubergine mozzarella)', price: '5,00€/pcs', description: 'Boulettes de riz farcies et panées.', image: '/images/arancini.jpg', vegetarian: false, popular: false },
      { name: 'Bocconcino (mozzarella / bœuf / gorgonzola spéciaux)', price: '3,00€/pcs', description: 'Petites bouchées italiennes.', image: '/images/bocconcino.jpg', vegetarian: false, popular: false },
      { name: 'Lasagne du jour', price: '11,00€/part', description: 'Lasagne maison selon l’inspiration.', image: '/images/lasagne.jpg', vegetarian: false, popular: false },
      { name: 'Panini du jour', price: '4,00€/pcs', description: 'Panini chaud du jour.', image: '/images/panini.jpg', vegetarian: false, popular: false },
      { name: 'Parmiggiana au four', price: '12,00€/part', description: 'Gratin d’aubergines, sauce tomate, parmesan.', image: '/images/parmiggiana-four.jpg', vegetarian: true, popular: false },
      { name: 'Braciole Calabrese (riz, mortadelle, mozzarella frit)', price: '8,00€/pcs', description: 'Croquette farcie et frite.', image: '/images/braciole.jpg', vegetarian: false, popular: false },
      { name: 'Salade du jour', price: '8,00€/pcs', description: 'Salade fraîche maison.', image: '/images/salade.jpg', vegetarian: true, popular: false }
    ],
    plats_chauffes: [
      { name: 'L\'alex (seiches, encre de seiche, sauce tomate)', price: '13,00€', description: 'Plat chaud aux seiches et sauce tomate.', image: '/images/lalexchaud.jpg', vegetarian: false, popular: false },
      { name: 'Arrabiata (sauce tomates cerises, piment)', price: '13,00€', description: 'Pâtes à la sauce arrabiata épicée.', image: '/images/arrabiatachaud.jpg', vegetarian: true, popular: false },
      { name: 'La L\'Aur (sauce tomates cerises, olives)', price: '13,00€', description: 'Pâtes à la sauce tomate et olives.', image: '/images/laurchaud.jpg', vegetarian: true, popular: false },
      { name: 'Bolognaise (bœuf, vin, sauce tomate)', price: '11,00€', description: 'Bolognaise cuisinée avec du vin.', image: '/images/bolognaisechaud.jpg', vegetarian: false, popular: false },
      { name: 'La Blanche (mascarpone, gorgonzola)', price: '13,00€', description: 'Plat chaud à base de fromage.', image: '/images/blanchechaud.jpg', vegetarian: true, popular: false },
      { name: 'La Curry (poulet, curry, mascarpone)', price: '13,00€', description: 'Plat au poulet curry et mascarpone.', image: '/images/currychaud.jpg', vegetarian: false, popular: false },
      { name: 'La Kev (gorgonzola, guanciale, mascarpone)', price: '13,00€', description: 'Carbonara revisitée au fromage.', image: '/images/kevchaud.jpg', vegetarian: false, popular: false },
      { name: 'Vongole (palourdes, sauce tomate, vin blanc)', price: '14,00€', description: 'Pâtes aux palourdes et vin blanc.', image: '/images/vongole.jpg', vegetarian: false, popular: false },
      { name: 'La Toto (carbonara: guanciale, œuf, parmesan)', price: '13,00€', description: 'Carbonara traditionnelle italienne.', image: '/images/toto.jpg', vegetarian: false, popular: false },
      { name: 'Parmigiana (aubergines, sauce tomate cerises, parmesan)', price: '12,00€', description: 'Version chaude de la parmigiana.', image: '/images/parmiggianachaud.jpg', vegetarian: true, popular: false },
      { name: 'Pesto / Pesto courgette', price: '11,00€', description: 'Pâtes au pesto ou pesto courgette.', image: '/images/pestochaud.jpg', vegetarian: true, popular: false },
      { name: 'La Siciliana (anchois, tomates cerises, câpres, olive)', price: '11,00€', description: 'Pâtes sauce Siciliana.', image: '/images/sicilianachaud.jpg', vegetarian: false, popular: false },
      { name: 'Salmone (saumon frais, citron, mascarpone)', price: '13,00€', description: 'Saumon frais et sauce crémeuse.', image: '/images/salmone.jpg', vegetarian: false, popular: false },
      { name: 'Bolets, truffe, morilles, mascarpone', price: '12,00€', description: 'Plat riche aux champignons et truffe.', image: '/images/boletschaud.jpg', vegetarian: true, popular: false },
      { name: 'La Salsa (sauce tomate italienne)', price: '10,00€', description: 'Plat simple à la sauce tomate.', image: '/images/salsachaud.jpg', vegetarian: true, popular: false },
      { name: 'Eli (curry, mascarpone)', price: '10,50€', description: 'Plat doux au curry.', image: '/images/elichaud.jpg', vegetarian: true, popular: false },
      { name: 'Tonno (sauce tomate cerise, olives, câpres, thon rouge)', price: '13,00€', description: 'Plat de pâtes au thon rouge.', image: '/images/tonno.jpg', vegetarian: false, popular: false },
      { name: 'Pistacchiosa (pistache, mortadelle, mascarpone)', price: '13,00€', description: 'Pistache et mortadelle crémeuse.', image: '/images/pistacchiosa.jpg', vegetarian: false, popular: false }
    ]
  };
  
  


  return (
    <section
      id="menu"
      ref={ref}
      className={`py-20 transition-opacity duration-700 bg-[#f4f4f4] ${isVisible ? 'animate-fade-in-up' : 'opacity-0'
        }`}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#CD212A] text-white rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">🍝</span>
            <span className="font-medium">La Nostra Carta</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Notre Menu
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez nos spécialités italiennes préparées avec amour selon les recettes traditionnelles de la Nonna
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            /* ...import et setup identiques... */

            <button
              key={category.id}
              onClick={() => {
                setActiveCategory(category.id);
                setCurrentPage(0);
              }}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${activeCategory === category.id
                  ? 'bg-[#CD212A] text-white '
                  : 'bg-white text-gray-700 hover:bg-[#008C45] hover:text-white border border-gray-200'
                }`}
            >
              <span className="text-xl">{category.icon}</span>
              <span>{category.name}</span>
            </button>

          ))}
        </div>

        {/* Menu Items Grid */}
        {/* Menu Items Grid with Pagination */}
        {/* Menu Items Grid with Pagination + Swipe */}
        {/* Scrollable horizontal container */}
        {/* Menu Items Grid - Scroll vertical automatique */}
        {/* Menu Items Grid avec scroll si plus de 6 */}
        <div className="max-h-[800px] overflow-y-auto pr-2">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-full">

            {menuItems[activeCategory]?.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden transition-all duration-300 transform hover:scale-105 group flex flex-col min-h-[100px]"
              >
                {/* Image */}
               

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Footer (bouton aligné en bas) */}
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex items-center gap-1 text-gray-500 text-sm">
                      <Clock size={16} />
                      <span>15-20 min</span>
                    </div>
                    <button
                      onClick={() => addToCart(item)}
                      className="bg-[#CD212A] text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-[#a1111b] transition-colors"
                    >
                      Ajouter au panier
                    </button>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>











      </div>
    </section>
  );
};

export default Menu;