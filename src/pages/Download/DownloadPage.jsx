import React, { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../config/firebase";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import "./DownloadPage.css";

const DownloadPage = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const querySnapshot = await getDocs(collection(db, "mydata"));
      const docs = [];
      querySnapshot.forEach((doc) => {
        const { input, instruction, output } = doc.data();
        docs.push({ input, instruction, output });
      });
      setData(docs);
    };
    fetchData();
  }, []);

  const handleDownloadJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    saveAs(blob, "mydata.json");
  };

  const handleDownloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "mydata");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "mydata.xlsx");
  };

  return (
    <div className="download-page d-flex flex-column align-items-center">
      <h2>Download My Data</h2>
      <div className="buttons">
        <button className="btn" onClick={handleDownloadJSON}>Download JSON</button>
        <button className="btn" onClick={handleDownloadExcel}>Download Excel</button>
      </div>
    </div>
  );
};

export default DownloadPage;
