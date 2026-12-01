import { useParams } from "react-router-dom";
import "../css/game.css";
import { useEffect, useState } from "react";
import { api } from "../utils/api";
import type { CategoryProp, MaterialsProp } from "../utils/types";

type GameProp = {
  astiat: CategoryProp[];
};

function Game({ astiat }: GameProp) {
  const { cate_id, length } = useParams();
  const [answered, setAnswered] = useState(false);
  const [correctlyAnswered, setCorrectlyAnswered] = useState<boolean | null>(
    null,
  );

  //materials from the selected category
  const [materials, setMaterials] = useState<MaterialsProp[]>([
    {
      id: 0,
      aihealue_id: 0,
      nimi: "",
      astia_id: 0,
      selity: "",
    },
  ]);

  //current question index
  const [currentQIndex, setCurrentQIndex] = useState(0);

  useEffect(() => {
    api.get(`/materials/${cate_id}/${length}`).then((res) => {
      setMaterials(res.data);
    });
  }, []);

  //check selected Answer
  const checkAnswer = (id: number) => {
    console.log(id);
  };

  return (
    <div className="gameTypeCont">
      <div className="selectionCont">
        <h1>Choose the correct Answer</h1>
        <div className="material">{materials[currentQIndex].nimi}</div>
        <div className="options">
          {astiat.map((astiat, index) => (
            <button
              className={
                correctlyAnswered == null
                  ? "unanswered"
                  : correctlyAnswered == true
                    ? "correctAnswer"
                    : "wrongAnswer"
              }
              onClick={() => checkAnswer(index)}
            >
              {astiat.nimi}
            </button>
          ))}
        </div>
        {answered && <p>{materials[currentQIndex].selity}</p>}
        {answered && (
          <button className="authBtn" type="submit" onClick={()=>{
            
          }}>
            Next
          </button>
        )}
      </div>
    </div>
  );
}

export default Game;
