import { useContext } from "react";
import CommanderContext from "../../Context/CommanderData";
function Formulaire() {
  const { formData, errors, handleChange, handleSubmit } = useContext(CommanderContext);
  return (
    <div className='max-w-[2000px] p-5 md:w-[50%]'>
      <h1 className='text-wrap text-5xl font-semibold text-center text-black'>Details de facturation</h1>
      <div>
        <form onSubmit={handleSubmit} className='flex flex-wrap'>
          <label htmlFor="prenom">Prenom *</label>
          <input type="text" name="prenom" value={formData.prenom} onChange={handleChange} />
          {errors.prenom && <span className="text-red-500">{errors.prenom}</span>}

          <label htmlFor="nom">Nom *</label>
          <input type="text" name="nom" value={formData.nom} onChange={handleChange} />
          {errors.nom && <span className="text-red-500">{errors.nom}</span>}

          <label htmlFor="rue">Numero et nom de rue *</label>
          <input type="text" name="rue" value={formData.rue} onChange={handleChange} placeholder='Numero de voie et nom de la rue' />
          {errors.rue && <span className="text-red-500">{errors.rue}</span>}

          <label htmlFor="ville">Ville *</label>
          <input type="text" name="ville" value={formData.ville} onChange={handleChange} />
          {errors.ville && <span className="text-red-500">{errors.ville}</span>}

          <label htmlFor="codePostal">Code postal *</label>
          <input type="text" name="codePostal" value={formData.codePostal} onChange={handleChange} />
          {errors.codePostal && <span className="text-red-500">{errors.codePostal}</span>}

          <label htmlFor="telephone">Telephone</label>
          <input type="text" name="telephone" value={formData.telephone} onChange={handleChange} />
          {errors.telephone && <span className="text-red-500">{errors.telephone}</span>}

          <label htmlFor="email">E-mail</label>
          <input type="text" name="email" value={formData.email} onChange={handleChange} />
          {errors.email && <span className="text-red-500">{errors.email}</span>}

        </form>
      </div>
    </div>
  );
}

export default Formulaire;
