import { Navigate, useNavigate, useParams } from "react-router-dom";
import "../css/game.css";
import { useEffect, useState } from "react";
import { api } from "../utils/api";
import type { CategoryProp, MaterialsProp } from "../utils/types";

type GameProp = {
  astiat: CategoryProp[];
};

function Game({ astiat }: GameProp) {
  const { cate_id, length } = useParams();
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [correctlyAnswered, setCorrectlyAnswered] = useState<boolean | null>(
    null,
  );
  const navigate = useNavigate();
  //materials from the selected category
  const [materials, setMaterials] = useState<MaterialsProp[]>([
    {
      id: 0,
      aihealue_id: 0,
      nimi: "",
      astia_id: 0,
      selitys: "",
    },
  ]);

  //current question index
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswerId, setSelectedAnswerId] = useState<number | null>(null);

  useEffect(() => {
    api.get(`/materials/${cate_id}/${length}`).then((res) => {
      console.log(res.data);
      setMaterials(res.data);
    });
  }, []);

  useEffect(() => {
    if (!selectedAnswerId) return;
    //check selected Answer
    const checkAnswer = () => {
      setAnswered(true);
      if (materials[currentQIndex].astia_id === selectedAnswerId) {
        setCorrectlyAnswered(true);
        setScore((prevV) => prevV + 1);
      } else {
        setCorrectlyAnswered(false);
      }
    };
    checkAnswer();
  }, [selectedAnswerId]);

  if (!length || !cate_id) {
    return <Navigate to="/gameType" />;
  }

  return (
    <div className="gameTypeCont">
      <div className="selectionCont">
        <h1>Choose the correct Answer</h1>
        <div className="quizCardHeader">
          <div className="material">
            {currentQIndex + 1}. {materials[currentQIndex]?.nimi}
          </div>
          <div className="score">
            Score: {score}/{length}
          </div>
        </div>
        <div className="options">
          {astiat.map((astia, index) => (
            <button
              key={index}
              className={
                correctlyAnswered == null || selectedAnswerId != astia.id
                  ? "unanswered"
                  : selectedAnswerId == astia.id && correctlyAnswered == true
                    ? "correctAnswer"
                    : "wrongAnswer"
              }
              onClick={() => {
                setSelectedAnswerId(astia.id);
              }}
            >
              {astia.nimi}
            </button>
          ))}
        </div>
        {answered && <p className="desc">{materials[currentQIndex].selitys}</p>}
        {answered && (
          <button
            className="authBtn"
            type="submit"
            disabled={selectedAnswerId == null}
            onClick={() => {
              if (currentQIndex + 1 == Number(length)) {
                setCorrectlyAnswered(null);
                setAnswered(false);
                navigate(`/result/${score}/${length}`);
              } else {
                setCurrentQIndex((prevV) => prevV + 1);
                setCorrectlyAnswered(null);
                setAnswered(false);
              }
            }}
          >
            {currentQIndex + 1 == Number(length) ? "To Results" : "Next"}
          </button>
        )}
      </div>
    </div>
  );
}

export default Game;
