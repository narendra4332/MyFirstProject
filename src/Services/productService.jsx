import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
} from "firebase/firestore";

import { db } from "../Firebase";

// Get All Products
export const getProducts = async () => {
  const snapshot = await getDocs(collection(db, "Products"));

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// Get Product By Slug
export const getProductBySlug = async (slug) => {
  const snapshot = await getDocs(collection(db, "Products"));

  const product = snapshot.docs
    .map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))
    .find((product) => product.Slug === slug);

  return product || null;
};

// Add Product
export const addProduct = async (productData) => {
  return await addDoc(collection(db, "Products"), productData);
};

// Update Product
export const updateProduct = async (id, data) => {
  return await updateDoc(doc(db, "Products", id), data);
};

// Delete Product
export const deleteProduct = async (id) => {
  return await deleteDoc(doc(db, "Products", id));
};