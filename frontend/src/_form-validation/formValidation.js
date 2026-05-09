export const validateForm = (formData) => {
    let tempErrors = {};
    if (!formData.prenom) tempErrors.prenom = "Prenom est requis";
    if (!formData.nom) tempErrors.nom = "Nom est requis";
    if (!formData.rue) tempErrors.rue = "Numero et nom de rue sont requis";
    if (!formData.ville) tempErrors.ville = "Ville est requise";
    if (!formData.codePostal) tempErrors.codePostal = "Code postal est requis";
    if (formData.telephone && !/^\d{10}$/.test(formData.telephone)) tempErrors.telephone = "Telephone doit etre un numero valide de 10 chiffres";
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = "E-mail doit etre une adresse valide";
  
    return tempErrors;
  };
  