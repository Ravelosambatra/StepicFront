// OffreDetaille.jsx
import React, { useState } from "react";
import {
  Compass,
  Image,
  Globe,
  Video,
  Megaphone,
  Calendar,
  Book,
  // ChevronDown,
  // ChevronUp,
} from "lucide-react";
import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";

const OffreDetaille = () => {
  const [activeMenu, setActiveMenu] = useState("");

  const menuItems = [
    { name: "Stratégie & Conseil", icon: Compass, link: "" },
    { name: "Identité visuelle & Design", icon: Image, link: "offreIdentite" },
    { name: "Communication digitale", icon: Globe, link: "offreCommunication" },
    { name: "Production audiovisuelle", icon: Video, link: "offreProduction" },
    { name: "Publicité & Médias", icon: Megaphone, link: "offrePublicite" },
    { name: "Événementiel", icon: Calendar, link: "offreEvenementiel" },
    { name: "Formation & Ateliers", icon: Book, link: "offreFormation" },
  ];

  const handleMenuClick = (name) => {
    setActiveMenu(name);
  };

  const renderMenuItem = (itemName, Icon, url) => {
    const isActive = activeMenu === itemName;
    return (
      <Link
        key={itemName}
        onClick={() => handleMenuClick(itemName)}
        to={url}
        
        className={`flex justify-center lg:justify-start items-center gap-3 px-1 py-3 lg:px-3 lg:py-3 cursor-pointer rounded transition
          ${
            isActive
              ? "bg-gradient-to-r from-[#8a2be2] to-[#6c63ff]"
              : "hover:bg-gradient-to-r from-[#8a2be2] to-[#6c63ff]"
          }`}
      >
        <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-black"}`} />
        {/* MODIFICATION CLÉ : Le texte est masqué sur mobile (hidden) et affiché sur desktop (lg:block) */}
        <span className={`${isActive ? "text-white" : "text-black"} hidden lg:block`}>
          {itemName}
        </span>
      </Link>
    );
  };

  return (
    <div className="relative flex min-h-screen bg-gray-100">
      {/* Sidebar - Horizontal TOP on Mobile, Vertical LEFT on Desktop */}
      <aside className="
        w-full lg:w-64 // Pleine largeur sur mobile, 64 sur desktop
        bg-white/80 backdrop-blur-md fixed // Barre fixe
        top-0 left-0 shadow-md p-3 // Mobile: position en haut
        lg:top-0 lg:h-full lg:pt-20 lg:p-5 // Desktop: hauteur max, pt-20 pour compenser un header
        z-10 // Assure que la barre est au-dessus du contenu
      ">
        {/* Menu List - Horizontal sur Mobile, Vertical sur Desktop */}
        <ul className="flex justify-around space-x-0 lg:flex-col lg:space-y-6">
          {menuItems.map((item) => renderMenuItem(item.name, item.icon, item.link))}
        </ul>
      </aside>

      {/* Contenu principal */}
      <main className="
        flex-1 p-8 text-black
        mt-16 // AJOUT : Marge pour dégager la barre horizontale mobile (hauteur approx. 4rem = 16)
        lg:mt-0 // SUPPRIME la marge sur desktop
        lg:ml-64 // AJOUT : Marge pour dégager la barre verticale desktop (largeur 64)
      ">
        {/* L'Outlet sera maintenant correctement affiché sous la barre de navigation */}
        <Outlet />
      </main>
    </div>
  );
};

export default OffreDetaille;