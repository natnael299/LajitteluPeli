import type { CategoryProp } from "../utils/types";
import "../css/dashboard.css";
import { useEffect, useState } from "react";
import { api } from "../utils/api";
import { Pen, Trash } from "lucide-react";
import Dialog from "./Dialog";
type DashProp = {
  cate: CategoryProp[];
  astiat: CategoryProp[];
};

function Dashboard({ cate, astiat }: DashProp) {
  const [selectedCate, setSelectedCate] = useState(1);
  const [selectedMaterialId, setSelectedMaterialId] = useState<number | null>(
    null,
  );
  const [materials, setMaterials] = useState([
    {
      id: 0,
      nimi: "",
      astia_id: 0,
      selitys: "",
    },
  ]);

  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);

  //fetch question based on category id
  useEffect(() => {
    api
      .get(`/materialsAdmin/${selectedCate}/${(currentPage - 1) * 5}/${5}`)
      .then((res) => {
        setMaterials(res.data);
      })
      .finally(() => {
        const quantity = cate.find((cate) => cate.id == selectedCate)?.totalQ;
        if (!quantity) return;
        setTotalPages(Math.ceil(quantity / 5));
      });
  }, [cate, selectedCate, currentPage]);

  //get the correct astia/bucket
  const getBucket = (id: number): string => {
    const nimi = astiat?.find((astia) => astia.id == id)?.nimi;
    return String(nimi);
  };

  return (
    <div className="gameTypeCont">
      <div className="dashCont">
        <h1>Categories</h1>
        <div className="cateCont">
          {cate.map((cate, index) => (
            <div className="cate" key={index}>
              <button
                className="categories"
                key={index}
                onClick={() => {
                  setSelectedCate(cate.id);
                }}
              >
                {index + 1}. {cate.nimi}({cate.totalQ})
              </button>
            </div>
          ))}
        </div>
        <button
          className="addCateBtn"
          popoverTarget="add_cate_dialog"
          popoverTargetAction="show"
        >
          New Category
        </button>
      </div>

      {/*** TABLE + PAGINATION */}
      <div className="rightSideCont">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>NIMI</th>
              <th>OIKEA ASTIA</th>
              <th>SELITYS</th>
              <th></th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {materials.map((m, i) => (
              <tr key={i}>
                <td>{m.id}</td>
                <td>{m.nimi}</td>
                <td>{getBucket(m.astia_id)}</td>
                <td>{m.selitys}</td>
                <td>
                  <button
                    popoverTarget="edit_mat_dialog"
                    popoverTargetAction="show"
                    onClick={() => setSelectedMaterialId(m.id)}
                  >
                    <Pen size={20} color="green" />
                  </button>
                </td>
                <td>
                  <button
                    popoverTarget="delete_mat_dialog"
                    popoverTargetAction="show"
                    onClick={() => setSelectedMaterialId(m.id)}
                  >
                    <Trash size={20} color="red" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div>
          {totalPages > 1 && (
            <div className="pagBtns">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  className="pagBtn"
                  onClick={() => setCurrentPage(i + 1)}
                  key={i}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}

          <button
            className="addMatBtn"
            popoverTarget="add_mat_dialog"
            popoverTargetAction="show"
          >
            Add A New Material
          </button>
        </div>
        <>
          {/** Action Dialogs */}
          <Dialog
            dialog_id="add_cate_dialog"
            type="add_cat"
            title="Add a new category"
          />
          <Dialog
            dialog_id="add_mat_dialog"
            type="add_mat"
            title="Add a new material"
            cate={cate}
            astias={astiat}
          />
          <Dialog
            dialog_id="edit_mat_dialog"
            type="edit_mat"
            title="Edit a material"
            id={selectedMaterialId}
            cate={cate}
            astias={astiat}
          />
          <Dialog
            dialog_id="delete_mat_dialog"
            type="delete_mat"
            title="Delete a material"
            id={selectedMaterialId}
            cate={cate}
            astias={astiat}
          />
        </>
      </div>
    </div>
  );
}

export default Dashboard;
