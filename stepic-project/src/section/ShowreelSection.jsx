import React from 'react';
import showreel from '../assets/showreel.mp4';

function ShowreelSection() {
  return (
   
    <div className='relative w-full max-w-7xl mx-auto bg-black py-15' id='showreel'>
      <video 
        controls
        className='w-full' 
        style={{ height: 'auto', maxHeight: '60vh' }}
      >
        <source src={showreel} type="video/mp4" />
        Votre navigateur ne supporte pas la vidéo HTML5.
      </video>
    </div>
  );
}

export default ShowreelSection;