import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import HomePage from "./pages/Home/HomePage";
import AddItemPage from "./pages/ItemForm/AddItemPage";
import EditItemPage from "./pages/ItemForm/EditItemPage";
import BottomNav from "./components/common/BottomNav/BottomNav";
import DownloadPage from "./pages/Download/DownloadPage";

const AppWrapper = () => {
  const location = useLocation();
  let currentPage = "home";
  if (location.pathname === "/download") currentPage = "download";
  return <BottomNav currentPage={currentPage} />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add" element={<AddItemPage />} />
        <Route path="/edit/:id" element={<EditItemPage />} />
        <Route path="/download" element={<DownloadPage />} />
        <Route path="*" element={<div>404 Not Found</div>} />
      </Routes>
      <AppWrapper />
    </Router>
  );
}

export default App;
