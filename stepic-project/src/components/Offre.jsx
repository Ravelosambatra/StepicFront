import React from 'react'
import { FaLongArrowAltRight } from "react-icons/fa"
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

function Offre({ nom, description, image, button, categorieId}) {
  const navigate = useNavigate()
  const redirect = () => {
    const path = button === "S'inscrire" ? '/inscription' : '/commande'

    if(path == "/commande" || "/inscription") {
      navigate(path, {state : { preselectedCategoryId: categorieId }})
    } else {
      navigate(path)
    }
  }

  return (
    <div
      className="w-full max-w-xs sm:max-w-sm md:max-w-md p-6 sm:p-8 flex flex-col justify-between gap-4 rounded-2xl mx-auto"
      style={{
        background: "white",
        boxShadow: "0 10px 20px rgba(0,0,0,0.4), 0 6px 6px rgba(0,0,0,0.2)", // <-- effet 3D
      }}
    >
      {/* Image */}
      <div className="flex justify-center">
        <img
          src={image}
          alt={nom}
          className="h-48 sm:h-52 md:h-60 object-cover rounded-lg w-full"
          loading='lazy'
        />
      </div>

      {/* Texte et bouton */}
      <div className="flex flex-col gap-4">
        <div className="text-center">
          <h3 className="font-bold text-lg sm:text-xl text-black mb-3">{nom}</h3>
          <p className='text-base h-[117px] text-black md:text-lg leading-relaxed mb-[15px]'>{description}</p>
        </div>
        <div className="flex justify-center">
          <Button
            variant="default"
            size="default"
            onClick={redirect}
            className="flex items-center gap-2 px-6 py-2 rounded-full text-white font-semibold 
                     bg-gradient-to-r from-[#8a2be2] to-[#6c63ff] hover:from-[#6c63ff] hover:to-[#8a2be2]
                     shadow-lg transition-colors duration-300 cursor-pointer h-14 md:h-12 min-w-40 w-48"
          >
            {button} <FaLongArrowAltRight />
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Offre
