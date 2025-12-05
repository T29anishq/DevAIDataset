import React, { useState } from "react";
import { db } from "../../../config/firebase";
import { doc, setDoc, addDoc, collection } from "firebase/firestore";
import "./EditForm.module.css";

const EditForm = ({ item, onClose, refreshList }) => {
  const [input, setInput] = useState(item ? item.input : "");
  const [instruction, setInstruction] = useState(item ? item.instruction : "");
  const [output, setOutput] = useState(item ? item.output : "");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (item) {
        // edit existing
        await setDoc(doc(db, "mydata", item.id), { input, instruction, output });
      } else {
        // add new
        await addDoc(collection(db, "mydata"), { input, instruction, output });
      }
      refreshList();
      onClose();
    } catch (error) {
      console.error("Error saving document:", error);
    }
  };

  return (
    <form className="edit-form" onSubmit={handleSubmit}>
      <label>Input</label>
      <input value={input} onChange={(e) => setInput(e.target.value)} required />
      
      <label>Instruction</label>
      <input value={instruction} onChange={(e) => setInstruction(e.target.value)} />
      
      <label>Output</label>
      <textarea value={output} onChange={(e) => setOutput(e.target.value)} required />

      <button type="submit">{item ? "Update" : "Add"}</button>
      <button type="button" onClick={onClose}>Cancel</button>
    </form>
  );
};

export default EditForm;
