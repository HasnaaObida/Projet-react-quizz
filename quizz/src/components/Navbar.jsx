import React from 'react'
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
   <nav>
   <div>
      
        <Link to="/">Accueil</Link>
        <Link to="/quiz">Quiz</Link>
        <Link to="/result">Résultat</Link>
      
    </div>
    </nav>
  )
}


