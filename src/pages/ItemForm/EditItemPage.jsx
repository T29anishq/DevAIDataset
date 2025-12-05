import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../../config/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import "./AddItemPage.css"; // same styles as AddItemPage

const EditItemPage = () => {
  const { id } = useParams();
  const [input, setInput] = useState("");
  const [instruction, setInstruction] = useState("");
  const [output, setOutput] = useState("");
  const navigate = useNavigate();

  const inputRef = useRef(null);
  const outputRef = useRef(null);

  // Auto-resize textareas
  const adjustHeight = (ref) => {
    if (ref.current) {
      ref.current.style.height = "auto";
      ref.current.style.height = ref.current.scrollHeight + "px";
    }
  };

  useEffect(() => {
    const fetchItem = async () => {
      const docRef = doc(db, "mydata", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setInput(data.input);
        setInstruction(data.instruction || "");
        setOutput(data.output);

        setTimeout(() => {
          adjustHeight(inputRef);
          adjustHeight(outputRef);
        }, 50);
      } else {
        console.error("Document not found!");
        navigate("/");
      }
    };
    fetchItem();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await setDoc(doc(db, "mydata", id), { input, instruction, output });
      navigate("/");
    } catch (error) {
      console.error("Error updating document:", error);
    }
  };

  return (
    <div className="add-item-page">
      <div className="add-header shadow-sm">
        <h2>Edit Item</h2>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="modern-form full-width-form">

          <div className="input-block">
            <label>Input</label>
            <textarea
              ref={inputRef}
              className="form-control glass-input autoheight"
              value={input}
              onChange={(e) => { setInput(e.target.value); adjustHeight(inputRef); }}
              placeholder="Enter your input..."
              required
            />
          </div>

          <div className="input-block">
            <label>Instruction</label>
            <input
              className="form-control glass-input"
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              placeholder="Optional instruction"
            />
          </div>

          <div className="input-block">
            <label>Output</label>
            <textarea
              ref={outputRef}
              className="form-control glass-input autoheight"
              value={output}
              onChange={(e) => { setOutput(e.target.value); adjustHeight(outputRef); }}
              placeholder="Enter the output..."
              required
            />
          </div>

          <button type="submit" className="btn submit-btn mt-3">
            Save
          </button>

          <button
            type="button"
            className="btn cancel-btn mt-2"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>

        </form>
      </div>
    </div>
  );
};

export default EditItemPage;
