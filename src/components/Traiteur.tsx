import React, { useState } from 'react';

const Catering = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    prestation: '',
    phone: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePrestationSelect = (prestation: string) => {
    setFormData({ ...formData, prestation });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Formulaire soumis :', formData);
    alert("Votre demande de devis a été envoyée !");
    setFormData({
      name: '',
      email: '',
      prestation: '',
      phone: '',
      message: '',
    });
  };

  const prestationOptions = ['Mariage', 'Événement', 'Brunch'];

  return (
    <section id="catering" className="py-20 bg-gradient-to-br from-[#ffe5e5] to-[#d0f0e0]">


      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#383525] mb-4">Service Traiteur</h2>
          <p className="text-lg text-gray-700">
            ✨ Faites de votre événement un moment <strong>inoubliable</strong> grâce à notre service traiteur haut de gamme.
            <br />
            <span className="text-[#CD212A] font-semibold">Réponse sous 24h garantie</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-[#008C45] space-y-6 ">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-gray-400">
                  <i className="fas fa-user" />
                </span>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008C45]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Adresse email</label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-gray-400">
                  <i className="fas fa-envelope" />
                </span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008C45]"
                />
              </div>
            </div>
           
          </div>
          <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Numéro de téléphone</label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-gray-400">
                  <i className="fas fa-envelope" />
                </span>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008C45]"
                />
              </div>
            </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Type de prestation</label>
            <div className="flex flex-wrap gap-4">
              {prestationOptions.map((option) => (
                <button
                  type="button"
                  key={option}
                  onClick={() => handlePrestationSelect(option)}
                  className={`px-6 py-3 rounded-full border ${
                    formData.prestation === option
                      ? 'bg-[#CD212A] text-white border-[#CD212A]'
                      : 'bg-white text-gray-700 border-gray-300'
                  } transition-all duration-200 hover:shadow-md`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message (facultatif)</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008C45]"
              placeholder="Précisez vos attentes, le nombre de convives, la date souhaitée..."
            ></textarea>
          </div>

          <div className="text-center pt-4">
            <button
              type="submit"
              className="bg-[#CD212A] text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-[#a0171f] transition-all duration-300 shadow-md"
            >
              📩 Demander un devis
            </button>
          </div>
          
        </form>
      </div>
    </section>
  );
};

export default Catering;
