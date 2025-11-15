import React from 'react'
import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div class="Dhome">
      <h1>QuizWeb</h1>
      <p class="pHome">L’objectif de cette application de quiz est de permettre aux apprenants de tester 
      leurs connaissances de base en développement web de manière ludique et interactive.</p>
      <Link to="/quiz">
        <button id="btn">Commencer le quiz</button>
      </Link>
    </div>
  )
}

