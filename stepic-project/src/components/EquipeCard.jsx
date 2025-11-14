import React from 'react'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const EquipeCard = ({equipe}) => {
  return (
    <Card className="w-[90%] sm:w-[300px] md:w-[350px] py-[20px] px-[15px] bg-gradient-to-r from-[#8a2be2] to-[#6c63ff]">
        <div className="rounded-full m-auto border-8 border-gray-300 w-[150px] h-[150px] overflow-hidden">
            <img src={equipe.image} loading='lazy' alt="" className="rounded-full w-full h-full object-cover"/>
        </div>
        {/* Ajout de text-white pour les titres et descriptions */}
        <CardHeader className="text-center mt-4 text-white">
            <CardTitle>{equipe.nom} {equipe.prenom} </CardTitle>
            <CardDescription className="text-white/80">{equipe.role}</CardDescription>
        </CardHeader>
    </Card>
  )
}

export default EquipeCard