import React, { useEffect } from 'react';
import "./Accueil.scss";
import { FaLocationDot } from "react-icons/fa6";
import { images } from '../../autres/data.js';
import { motion, useMotionValue, useTransform, animate} from 'framer-motion';

const Accueil = () => {
    const countA = useMotionValue(0)
    const countB = useMotionValue(0)
    const countC = useMotionValue(0)

    const roundedA = useTransform(countA,Math.round)
    const roundedB = useTransform(countB,Math.round)
    const roundedC = useTransform(countC,Math.round)

    useEffect(() => {
        const animation1 = animate(countA, 9000, {duration: 10})
        const animation2 = animate(countB, 3150, {duration: 10})
        const animation3 = animate(countC, 421, {duration: 10})

        return animation1.stop, animation2.stop, animation3.stop;
    },[]);


  return (
    <div className='accueil-grid'>
      <div className='info'>
        <h1>Découvrez la résidence de vos rêves</h1>
        <p>
          Trouvez une résidence n'a jamais été un tel plaisir, naviguez au 
          travers des meilleures résidences du pays.
        </p>
        <div className="conteneur-recherche">
          <input type="text" />
          <FaLocationDot className='icon'/>
          <span className="btn">Chercher</span>
        </div>
        <div className="archievements">
          <div className="item">
            <h3>
              <span>+</span>
              <motion.strong>{roundedA}</motion.strong>
            </h3>
            <span>Résidences</span>
          </div>
          <div className="item">
            <h3>
              <span>+</span>
              <motion.strong>{roundedB}</motion.strong>
            </h3>
            <span>Clients satisfaits</span>
          </div>
          <div className="item">
            <h3>
              <span>+</span>
              <motion.strong>{roundedC}</motion.strong>
            </h3>
            <span>Partenaires</span>
          </div>
        </div>
      </div>
      <div className="conteneur-image">
        {/* Correction ici : utilisation d'une image spécifique sans guillemets dans src */}
        <img src={images.home1} alt="Résidence de luxe" />
      </div>
    </div>
  );
};

export default Accueil;