import React from 'react'
import { FaArrowRight } from 'react-icons/fa'
import personalData from "../../assets/personalData.png"

const Step1 = ({ register, errors, handleNext }) => {
 return (
  <div className="p-4 flex flex-col md:flex-row items-center gap-6">

    {/* Contenu principal */}
    <div className="w-full md:w-[50%] flex flex-col items-center md:items-start text-left">
      <h3 className="text-center md:text-left font-semibold text-3xl mb-6">
        Etape 1 : Infos Personnelles
      </h3>

      <div className="flex flex-col mb-6 w-full">
        <label htmlFor="nomClient" className="mb-1">Nom :</label>
        <input 
          type="text" 
          id="nom" 
          {...register("nomClient")} 
          className={`rounded-full focus:border-[#8a2be2] focus:ring-[#8a2be2] w-full ${errors.nomClient ? 'border-red-500 focus-visible:ring-red-500' : ''}`} 
        />
        {errors.nomClient && <p className="text-sm text-red-500 mt-1">{errors.nomClient.message}</p>}
      </div>

      <div className="flex flex-col mb-6 w-full">
        <label htmlFor="prenomClient" className="mb-1">Prenom(s) :</label>
        <input 
          type="text" 
          id="prenom" 
          {...register("prenomClient")} 
          className={`rounded-full focus:border-[#8a2be2] focus:ring-[#8a2be2] w-full ${errors.prenomClient ? 'border-red-500 focus-visible:ring-red-500' : ''}`} 
        />
        {errors.prenomClient && <p className="text-sm text-red-500 mt-1">{errors.prenomClient.message}</p>}
      </div>

      <div className="flex justify-center w-full">
        <button 
          type="button" 
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white font-semibold 
                     bg-gradient-to-r from-[#8a2be2] to-[#6c63ff] hover:from-[#6c63ff] hover:to-[#8a2be2] 
                     shadow-lg transition-colors duration-300 cursor-pointer h-14 md:h-12 w-full sm:w-48"
          onClick={() => handleNext()}
        >
          Suivant <FaArrowRight />
        </button>
      </div>
    </div>

    {/* Image visible seulement sur desktop et tablette */}
    <div className="hidden md:flex w-full md:w-[50%] justify-center">
      <img src={personalData} alt="Infos personnelles" className="max-w-full h-auto" />
    </div>

  </div>
);
}

export default Step1