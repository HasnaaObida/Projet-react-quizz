import { Link } from "react-router-dom";

export default function Result({ score, resetScore }) {
  const total = 10;
  const percentage = (score / total)*100;
  let message = "Peut mieux faire";
   if(percentage >= 80) 
      message="Excellent"
      else if(percentage >= 50)
      message="Bravo"


  return (
    <div class="result">
      <h2>Résultat du Quiz</h2>
      <p>Vous avez obtenu {score} / {total}</p>
      <h3>{message}</h3>
      <Link to="/quiz">
        <button onClick={resetScore}>Rejouer le quiz</button>
      </Link>

    </div>
  );
}