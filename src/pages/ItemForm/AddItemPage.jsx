import React, { useState, useEffect, useRef } from "react";
import { db } from "../../config/firebase";
import { collection, addDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "./AddItemPage.css";

const AddItemPage = () => {
  const [input, setInput] = useState("");
  const [instruction, setInstruction] = useState("");
  const [output, setOutput] = useState("");
  const navigate = useNavigate();

  const inputRef = useRef(null);
  const instructionRef = useRef(null);
  const outputRef = useRef(null);

  // Auto-resize textareas
  const handleAutoResize = (ref) => {
    if (ref.current) {
      ref.current.style.height = "auto";
      ref.current.style.height = ref.current.scrollHeight + "px";
    }
  };

  useEffect(() => { handleAutoResize(inputRef); }, [input]);
  useEffect(() => { handleAutoResize(instructionRef); }, [instruction]);
  useEffect(() => { handleAutoResize(outputRef); }, [output]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "mydata"), { input, instruction, output });
      navigate("/");
    } catch (error) {
      console.error("Error adding document:", error);
    }
  };

  return (
    <div className="add-item-page">
      <div className="add-header shadow-sm">
        <h2>Add New Item</h2>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="modern-form full-width-form glass-card">

          <div className="input-block">
            <label>Input</label>
            <textarea
              ref={inputRef}
              className="form-control glass-input autoheight"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter your input..."
              required
            />
          </div>

          <div className="input-block">
            <label>Instruction</label>
            <textarea
              ref={instructionRef}
              className="form-control glass-input autoheight"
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
              onChange={(e) => setOutput(e.target.value)}
              placeholder="Enter the output..."
              required
            />
          </div>

          <button type="submit" className="btn submit-btn mt-3">
            Add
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

export default AddItemPage;
