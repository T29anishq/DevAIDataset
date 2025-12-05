// src/services/firestoreService.js
import { db } from "../config/firebase";
import { collection, addDoc } from "firebase/firestore";

export const uploadDatasetToFirestore = async (dataset) => {
  const collectionRef = collection(db, "mydata");

  for (const item of dataset) {
    try {
      await addDoc(collectionRef, item);
      console.log("Document added:", item);
    } catch (error) {
      console.error("Error adding document:", error);
    }
  }
};
