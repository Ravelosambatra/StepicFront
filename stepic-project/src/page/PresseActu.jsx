import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import noData from "../assets/no-data.gif";

function PresseActu() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-start bg-white text-black py-10 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-15">
      <Tabs defaultValue="entreprise" className="w-full">
        {/* Liste des onglets */}
        <TabsList
          className="w-[30%] flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-8 bg-transparent mb-10 mt-10"
        >
          <TabsTrigger
            value="entreprise"
            className=" text-base sm:text-lg font-semibold text-black px-4 sm:px-6 py-2 sm:py-3 rounded-xl transition-all
              data-[state=active]:bg-gradient-to-r data-[state=active]:from-sky-400 
              data-[state=active]:via-indigo-600 data-[state=active]:to-purple-600 
              data-[state=active]:text-white shadow-md"
          >
            Entreprise
          </TabsTrigger>

          <TabsTrigger
            value="info"
            className="text-base sm:text-lg font-semibold text-black px-4 sm:px-6 py-2 sm:py-3 rounded-xl transition-all
              data-[state=active]:bg-gradient-to-r data-[state=active]:from-sky-400 
              data-[state=active]:via-indigo-600 data-[state=active]:to-purple-600 
              data-[state=active]:text-white shadow-md"
          >
            Infos
          </TabsTrigger>
        </TabsList>

        {/* Contenu Entreprise */}
        <TabsContent
          value="entreprise"
          className="flex flex-col lg:flex-row items-center justify-center text-center lg:text-left gap-8 lg:gap-12 px-2 sm:px-6 md:px-10"
        >
          <img
            src={noData}
            alt="Aucune donnée"
            className="w-64 sm:w-80 md:w-96 lg:w-[28rem] xl:w-[32rem] object-contain"
          />
          <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-lg leading-relaxed">
            Aucun contenu pour la section{" "}
            <span className="font-semibold">Entreprise</span> pour le moment !
          </p>
        </TabsContent>

        {/* Contenu Infos */}
        <TabsContent
          value="info"
          className="flex flex-col lg:flex-row items-center justify-center text-center lg:text-left gap-8 lg:gap-12 px-2 sm:px-6 md:px-10"
        >
          <img
            src={noData}
            alt="Aucune donnée"
            className="w-64 sm:w-80 md:w-96 lg:w-[28rem] xl:w-[32rem] object-contain"
          />
          <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-lg leading-relaxed">
            Aucun contenu pour la section{" "}
            <span className="font-semibold">Infos</span> pour l'instant !
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default PresseActu;
