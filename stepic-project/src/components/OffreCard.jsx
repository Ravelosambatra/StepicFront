import React from 'react'
import { FaLongArrowAltRight } from "react-icons/fa"
import { useNavigate } from 'react-router-dom'

const OffreCard = ({ section }) => {

  const navigate = useNavigate()
  const redirect = () => {
    // 1. Utiliser section.button pour déterminer le chemin (Corrigé)
    const path = section.button === "S'inscrire" ? '/inscription' : '/commande' 

    // 2. Fixer la condition d'URL (L'ancienne était toujours vraie)
    if(path === "/commande" || path === "/inscription") {
      navigate(path, {
        state : { 
          // NOUVEAU: Passage des IDs nécessaires pour la présélection
          preselectedCategorieId: String(section.categorie), // Assurez-vous que l'ID est une string
          preselectedServiceIds: [String(section.id)], // Assurez-vous que c'est un tableau de strings
        }
      })
    } else {
      navigate(path)
    }
  }

  return (
   
    <div className="relative p-[2px] w-full sm:max-w-sm md:max-w-md rounded-2xl bg-gradient-to-r from-[#8a2be2] to-[#6c63ff] shadow-lg hover:shadow-2xl transition-transform transform hover:scale-105 cursor-pointer mx-auto">
      <div className="bg-white rounded-2xl text-center flex flex-col items-center h-full">
        
       <div className='w-full rounded-tl-2xl rounded-tr-2xl bg-gradient-to-tr from-[#8a2be2] to-[#6c63ff] flex justify-center items-center'>
            <img
            
              src={section.image}
              alt={section.nom}
              className="w-32 h-32 sm:w-40 sm:h-40 object-contain rounded-full"
            />

          {/* <div className="w-36 h-36 sm:w-44 mt-1.5 sm:h-44 bg-gradient-to-tr from-[#8a2be2] to-[#6c63ff] rounded-full flex items-center justify-center mb-4 shadow-md">
            <img
            
              src={section.image}
              alt={section.nom}
              className="w-32 h-32 sm:w-40 sm:h-40 object-contain rounded-full"
            />
          </div> */}
       </div>
        <div className='flex flex-col items-center justify-center px-6 py-3 sm:px-8 sm:py-4'>
          <div className="flex flex-grow items-center h-24"> 
            
            <h3 className="text-xl md:text-xl font-extrabold text-black mb-3"> 
              {section.nom}
            </h3>

            {/* <p className="text-base md:text-lg text-black leading-snug mb-4">{section.description}</p> */}
          </div>
          
          <button 
            onClick={redirect}
            className="flex items-center justify-center gap-2 px-6 py-2 rounded-full text-white font-semibold bg-gradient-to-r from-[#8a2be2] to-[#6c63ff] hover:from-[#6c63ff] hover:to-[#8a2be2] shadow-lg transition-colors duration-300 cursor-pointer h-12 w-48 max-w-xs mt-auto" 
          >
            {section.button} <FaLongArrowAltRight />
          </button>
        </div>
      </div>
    </div>
  )
}

export default OffreCard