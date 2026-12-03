import { useNavigate, useParams } from "react-router-dom";
import "../css/game.css";
import { useAuth } from "../utils/auth";

function Result() {
  const { score, length } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="gameTypeCont">
      <div className="selectionCont">
        <h1>Your Result</h1>
        <div className="input-group">
          <label htmlFor="category">PLAYER</label>
          <input name="length" id="length" value={user?.username} />
        </div>
        <div className="input-group">
          <label htmlFor="length">RESULT</label>
          <input
            name="length"
            id="length"
            value={`RESULT: ${score}/${length}   *   PERCENTAGE: ${(Number(score) / Number(length)) * 100}%`}
          />
        </div>
        <button
          className="authBtn"
          type="submit"
          onClick={() => {
            navigate("/gameType");
          }}
        >
          Replay Game
        </button>
      </div>
    </div>
  );
}

export default Result;
