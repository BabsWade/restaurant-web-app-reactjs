import React, { useState } from 'react';

const Catering = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    prestation: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici, tu peux envoyer les données à un backend, email ou service tiers (formspree, etc.)
    console.log('Formulaire soumis :', formData);
    alert("Votre demande de devis a été envoyée !");
    setFormData({
      name: '',
      email: '',
      prestation: '',
      message: '',
    });
  };

  return (
    <section id="catering" className="py-20 bg-[#e6f7ef]">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#383525] mb-4">Service Traiteur</h2>
          <p className="text-lg text-gray-700">
            Pour vos événements spéciaux, notre équipe met les petits plats dans les grands. Mariages, brunchs, fêtes privées… demandez un devis personnalisé.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-[#d1e7dd] space-y-6 ">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008C45]"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Adresse email</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008C45]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="prestation" className="block text-sm font-medium text-gray-700 mb-1">Type de prestation</label>
            <select
              id="prestation"
              name="prestation"
              required
              value={formData.prestation}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008C45]"
            >
              <option value="">-- Sélectionnez une prestation --</option>
              <option value="Mariage">Mariage</option>
              <option value="Événement">Événement</option>
              <option value="Brunch">Brunch</option>
            </select>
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
            ></textarea>
          </div>

          <div className="text-center pt-4">
            <button
              type="submit"
              className="bg-[#CD212A] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#a0171f] transition-all duration-300"
            >
              Demander un devis
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Catering;
