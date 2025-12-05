import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../config/firebase";
import FAB from "../../components/common/FAB/FAB";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const querySnapshot = await getDocs(collection(db, "mydata"));
      const docs = [];
      querySnapshot.forEach((doc) => {
        docs.push({ id: doc.id, ...doc.data() });
      });
      setData(docs);
    };
    fetchData();
  }, []);

  const handleEdit = (item) => {
    navigate(`/edit/${item.id}`);
  };

  return (
    <div className="home-page-container">
      <div className="home-header shadow-sm">
        <h2 className="title">My Data</h2>
      </div>

      <div className="list mt-3">
        {data.map((item, index) => (
          <div
            key={item.id}
            className="list-card card mb-3"
            onClick={() => handleEdit(item)}
          >
            <div className="card-body d-flex align-items-start">
              <div className="number-badge">{index + 1}</div>

              <div className="ms-3 flex-grow-1">
                <p className="item-input-text">{item.input}</p>
              </div>

              <div className="edit-arrow">›</div>
            </div>
          </div>
        ))}
      </div>
   <div class="sizedbox"></div>

      <FAB />
    </div>
  );
};

export default HomePage;
