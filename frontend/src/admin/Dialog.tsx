import { useEffect, useState } from "react";
import type { CategoryProp } from "../utils/types";
import { api } from "../utils/api";

type DialogProp = {
  dialog_id: string;
  type: "add_cat" | "delete_mat" | "edit_mat" | "add_mat";
  title: string;
  id?: number | null;
  cate?: CategoryProp[];
  astias?: CategoryProp[];
};

function Dialog({ dialog_id, type, title, id, cate, astias }: DialogProp) {
  const [categoryName, setCategoryName] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [newMaterial, setNewMaterial] = useState({
    aihealue_id: 0,
    nimi: "",
    astia_id: 0,
    selitys: "",
  });

  useEffect(() => {
    if (id == null || type == "add_cat") return;
    api.get("/material/" + id).then((res) => {
      setNewMaterial(res.data);
    });
  }, [id, type]);

  const PerformAction = async () => {
    setMsg(null);
    try {
      let response;
      switch (type) {
        case "add_cat":
          response = await api.post("/addCate", { nimi: categoryName });
          break;
        case "delete_mat":
          if (id == null) {
            setMsg("Select a material first");
            return;
          }
          response = await api.delete(`/deleteMaterial/${id}`);
          break;
        case "edit_mat":
          if (id == null) {
            setMsg("Select a material first");
            return;
          }
          response = await api.put(`/editMat/${id}`, newMaterial);
          break;
        case "add_mat":
          response = await api.post("/addMat", newMaterial);
          break;
        default:
          return;
      }
      setMsg(response.data.message);
    } catch (error: unknown) {
      setMsg(error instanceof Error ? error.message : "Request failed");
    }
  };

  const returBtnLabel = () => {
    let label = "";
    switch (type) {
      case "add_cat":
        label = "Add";
        break;
      case "delete_mat":
        label = "Delete";
        break;
      case "edit_mat":
        label = "Edit";
        break;
      case "add_mat":
        label = "Add";
        break;

      default:
        break;
    }
    return label;
  };

  return (
    <dialog id={dialog_id} className="adminDialog" popover="auto">
      <h3>{title}</h3>
      <div className="dialogFields">
        {type == "add_cat" ? (
          <div className="input-group">
            <label htmlFor={`${dialog_id}-name`}>NIMI</label>
            <input
              name="name"
              required
              id={`${dialog_id}-name`}
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
            />
          </div>
        ) : (
          <>
            <div className="input-group">
              <label htmlFor={`${dialog_id}-name`}>NIMI</label>
              <input
                name="name"
                required
                id={`${dialog_id}-name`}
                value={newMaterial.nimi}
                onChange={(e) =>
                  setNewMaterial({ ...newMaterial, nimi: e.target.value })
                }
              />
            </div>
            <div className="input-group">
              <label htmlFor={`${dialog_id}-category`}>CATEGORY</label>
              <select
                required
                id={`${dialog_id}-category`}
                value={newMaterial.aihealue_id}
                onChange={(e) =>
                  setNewMaterial({
                    ...newMaterial,
                    aihealue_id: Number(e.target.value),
                  })
                }
              >
                <option value={0}>--- Valitse Kategory ---</option>
                {cate?.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.nimi}
                  </option>
                ))}
              </select>
            </div>
            <div className="input-group">
              <label htmlFor={`${dialog_id}-bucket`}>BUCKET</label>
              <select
                required
                id={`${dialog_id}-bucket`}
                value={newMaterial.astia_id}
                onChange={(e) =>
                  setNewMaterial({
                    ...newMaterial,
                    astia_id: Number(e.target.value),
                  })
                }
              >
                <option value={0}>--- Select a bucket ---</option>
                {astias?.map((astia) => (
                  <option key={astia.id} value={astia.id}>
                    {astia.nimi}
                  </option>
                ))}
              </select>
            </div>
            <div className="input-group">
              <label htmlFor={`${dialog_id}-description`}>SELITYS</label>
              <textarea
                required
                name="description"
                id={`${dialog_id}-description`}
                value={newMaterial.selitys}
                onChange={(e) =>
                  setNewMaterial({ ...newMaterial, selitys: e.target.value })
                }
                rows={4}
              />
            </div>
          </>
        )}
      </div>
      <div className="dialogActions">
        <button
          className={
            type == "delete_mat" ? "deleteDialogBtn" : "nonDeleteDialogBtn"
          }
          onClick={PerformAction}
        >
          {returBtnLabel()}
        </button>
        <button
          className="dialogBtn"
          popoverTarget={dialog_id}
          popoverTargetAction="hide"
        >
          Cancel
        </button>
      </div>
      {msg && <p>{msg}</p>}
    </dialog>
  );
}

export default Dialog;
