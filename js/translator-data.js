/* ===== TRANSLATOR DATA ===== */

window.TETranslator = {
  languages: [
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' }
  ],

  categories: [
    { id: 'basico', name: 'Básico' },
    { id: 'restaurante', name: 'Restaurante' },
    { id: 'transporte', name: 'Transporte' },
    { id: 'salud', name: 'Emergencias / Salud' },
    { id: 'turismo', name: 'Turismo' },
    { id: 'compras', name: 'Compras' }
  ],

  // Each entry: { es: "...", en: "...", fr: "...", de: "..." }
  phrases: {
    basico: [
      { es: "Hola / Buenos días", en: "Hello / Good morning", fr: "Bonjour", de: "Hallo / Guten Morgen" },
      { es: "Buenas tardes", en: "Good afternoon", fr: "Bon après-midi", de: "Guten Nachmittag" },
      { es: "Buenas noches", en: "Good evening / Good night", fr: "Bonsoir / Bonne nuit", de: "Guten Abend / Gute Nacht" },
      { es: "¿Cómo estás?", en: "How are you?", fr: "Comment allez-vous ?", de: "Wie geht es Ihnen?" },
      { es: "Bien, gracias", en: "Fine, thank you", fr: "Bien, merci", de: "Gut, danke" },
      { es: "Por favor", en: "Please", fr: "S'il vous plaît", de: "Bitte" },
      { es: "Gracias", en: "Thank you", fr: "Merci", de: "Danke" },
      { es: "De nada", en: "You're welcome", fr: "De rien", de: "Gern geschehen" },
      { es: "Sí / No", en: "Yes / No", fr: "Oui / Non", de: "Ja / Nein" },
      { es: "Lo siento / Perdón", en: "Sorry / Excuse me", fr: "Pardon / Excusez-moi", de: "Entschuldigung" },
      { es: "¿Habla inglés?", en: "Do you speak English?", fr: "Parlez-vous anglais ?", de: "Sprechen Sie Englisch?" },
      { es: "No entiendo", en: "I don't understand", fr: "Je ne comprends pas", de: "Ich verstehe nicht" },
      { es: "¿Cuánto cuesta?", en: "How much does it cost?", fr: "Combien ça coûte ?", de: "Wie viel kostet es?" }
    ],
    restaurante: [
      { es: "La cuenta, por favor", en: "The bill, please", fr: "L'addition, s'il vous plaît", de: "Die Rechnung, bitte" },
      { es: "Una mesa para dos", en: "A table for two", fr: "Une table pour deux", de: "Ein Tisch für zwei" },
      { es: "¿Qué me recomienda?", en: "What do you recommend?", fr: "Que recommandez-vous ?", de: "Was empfehlen Sie?" },
      { es: "Soy alérgico a...", en: "I'm allergic to...", fr: "Je suis allergique à...", de: "Ich bin allergisch gegen..." },
      { es: "Agua / Vino / Cerveza", en: "Water / Wine / Beer", fr: "Eau / Vin / Bière", de: "Wasser / Wein / Bier" },
      { es: "La carta / El menú", en: "The menu", fr: "La carte / Le menu", de: "Die Speisekarte / Das Menü" },
      { es: "Delicioso", en: "Delicious", fr: "Délicieux", de: "Köstlich" },
      { es: "¿Tienen opciones vegetarianas?", en: "Do you have vegetarian options?", fr: "Avez-vous des options végétariennes ?", de: "Haben Sie vegetarische Optionen?" },
      { es: "Para llevar", en: "To take away", fr: "À emporter", de: "Zum Mitnehmen" }
    ],
    transporte: [
      { es: "¿Dónde está la parada de guagua?", en: "Where is the bus stop?", fr: "Où est l'arrêt de bus ?", de: "Wo ist die Bushaltestelle?" },
      { es: "¿Cuánto cuesta un billete?", en: "How much is a ticket?", fr: "Combien coûte un billet ?", de: "Wie viel kostet ein Ticket?" },
      { es: "Quiero ir a...", en: "I want to go to...", fr: "Je veux aller à...", de: "Ich möchte nach..." },
      { es: "¿Está lejos?", en: "Is it far?", fr: "Est-ce loin ?", de: "Ist es weit?" },
      { es: "Derecha / Izquierda", en: "Right / Left", fr: "Droite / Gauche", de: "Rechts / Links" },
      { es: "Taxi", en: "Taxi", fr: "Taxi", de: "Taxi" },
      { es: "Alquiler de coches", en: "Car rental", fr: "Location de voitures", de: "Autovermietung" },
      { es: "Aeropuerto", en: "Airport", fr: "Aéroport", de: "Flughafen" }
    ],
    salud: [
      { es: "¡Ayuda!", en: "Help!", fr: "Au secours !", de: "Hilfe!" },
      { es: "Necesito un médico", en: "I need a doctor", fr: "J'ai besoin d'un médecin", de: "Ich brauche einen Arzt" },
      { es: "Llame a una ambulancia", en: "Call an ambulance", fr: "Appelez une ambulance", de: "Rufen Sie einen Krankenwagen" },
      { es: "¿Dónde está el hospital?", en: "Where is the hospital?", fr: "Où est l'hôpital ?", de: "Wo ist das Krankenhaus?" },
      { es: "Me duele aquí", en: "It hurts here", fr: "Ça fait mal ici", de: "Es tut hier weh" },
      { es: "Farmacia", en: "Pharmacy", fr: "Pharmacie", de: "Apotheke" },
      { es: "Número de emergencia: 112", en: "Emergency number: 112", fr: "Numéro d'urgence: 112", de: "Notrufnummer: 112" }
    ],
    turismo: [
      { es: "¿Dónde está la oficina de turismo?", en: "Where is the tourist office?", fr: "Où est l'office du tourisme ?", de: "Wo ist das Touristenbüro?" },
      { es: "¿Qué puedo visitar aquí?", en: "What can I visit here?", fr: "Que puis-je visiter ici ?", de: "Was kann ich hier besichtigen?" },
      { es: "¿Hay visitas guiadas?", en: "Are there guided tours?", fr: "Y a-t-il des visites guidées ?", de: "Gibt es Führungen?" },
      { es: "Entrada / Horario", en: "Entrance / Opening hours", fr: "Entrée / Horaires d'ouverture", de: "Eintritt / Öffnungszeiten" },
      { es: "Playa / Montaña", en: "Beach / Mountain", fr: "Plage / Montagne", de: "Strand / Berg" },
      { es: "Museo", en: "Museum", fr: "Musée", de: "Museum" },
      { es: "¿Puedo hacer fotos?", en: "Can I take photos?", fr: "Puis-je prendre des photos ?", de: "Darf ich Fotos machen?" }
    ],
    compras: [
      { es: "¿Cuánto cuesta?", en: "How much is it?", fr: "Combien ça coûte ?", de: "Wie viel kostet das?" },
      { es: "¿Tienen esto en otra talla?", en: "Do you have this in another size?", fr: "Avez-vous ceci dans une autre taille ?", de: "Haben Sie das in einer anderen Größe?" },
      { es: "Me lo llevo", en: "I'll take it", fr: "Je le prends", de: "Ich nehme es" },
      { es: "¿Aceptan tarjeta?", en: "Do you accept card?", fr: "Acceptez-vous la carte ?", de: "Akzeptieren Sie Karte?" },
      { es: "Descuento / Rebajas", en: "Discount / Sale", fr: "Réduction / Soldes", de: "Rabatt / Schlussverkauf" },
      { es: "Recuerdo / Souvenir", en: "Souvenir", fr: "Souvenir", de: "Andenken / Souvenir" }
    ]
  }
};
