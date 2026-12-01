import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../css/gameType.css";
import type { CategoryProp } from "../utils/types";

type SelectGameTypeProp = {
  cate: CategoryProp[];
};

function SelectGameType({ cate }: SelectGameTypeProp) {
  const navigate = useNavigate();
  const [gameType, setGameType] = useState({
    categoryId: 0,
    length: 5,
  });

  return (
    <div className="gameTypeCont">
      <div className="gameTypeCont">
        <div className="selectionCont">
          <h1>SELECT TYPE & LENGTH</h1>

          <div className="input-group">
            <label htmlFor="email">CATEGORY</label>
            <select
              id="email"
              onChange={(e) =>
                setGameType({ ...gameType, categoryId: Number(e.target.value) })
              }
            >
              {cate.length > 0 &&
                cate.map((cate, i) => (
                  <option key={i} value={cate.id}>
                    {cate.nimi}
                  </option>
                ))}
            </select>
          </div>

          <div className="input-group">
            <label htmlFor="password">LENGTH</label>
            <select
              id="password"
              onChange={(e) =>
                setGameType({ ...gameType, categoryId: Number(e.target.value) })
              }
            >
              {[5, 10, 15].map((num, i) => (
                <option key={i} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>

          <button
            className="authBtn"
            type="submit"
            onClick={() => {
              navigate(`game/${gameType.categoryId}/${gameType.length}`);
            }}
          >
            Start Game
          </button>
        </div>
      </div>
    </div>
  );
}

export default SelectGameType;
