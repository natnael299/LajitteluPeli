import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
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
  const [maxLength, setMaxLength] = useState(0);

  useEffect(() => {
    let ignore = false;

    //fetch length of the selected category
    const fetchLength = () => {
      if (gameType.categoryId == 0) return;
      const getLength = cate.find(
        (cate) => cate.id == gameType.categoryId,
      )?.totalQ;
      if (!getLength) return;
      if (!ignore) {
        setMaxLength(getLength);
      }
    };

    //call the funuction
    fetchLength();

    // Cleanup prevents setting state on stale requests
    return () => {
      ignore = true;
    };
  }, [cate, gameType.categoryId]);

  return (
    <div className="gameTypeCont">
      <div className="gameTypeCont">
        <div className="selectionCont">
          <h3>SELECT TYPE & LENGTH</h3>

          <div className="input-group">
            <label htmlFor="category">CATEGORY</label>
            <select
              id="category"
              onChange={(e) =>
                setGameType({ ...gameType, categoryId: Number(e.target.value) })
              }
            >
              <option value={0}>--- Valitse Kategory ---</option>
              {cate.length > 0 &&
                cate.map((cate, i) => (
                  <option key={i} value={cate.id}>
                    {cate.nimi}
                  </option>
                ))}
            </select>
          </div>

          <div className="input-group">
            <label htmlFor="length">LENGTH</label>
            <input
              disabled={gameType.categoryId === 0}
              type="number"
              name="length"
              id="length"
              onChange={(e) =>
                setGameType({
                  ...gameType,
                  length: Number(e.target.value),
                })
              }
              defaultValue={5}
              min={5}
              // set the total amount of questions with the selected id as max value
              max={maxLength}
            />
          </div>

          <button
            className="authBtn"
            type="submit"
            onClick={() => {
              if (gameType.categoryId !== 0 && gameType.length !== 0) {
                navigate(`/game/${gameType.categoryId}/${gameType.length}`);
              }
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
