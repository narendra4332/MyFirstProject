import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../Firebase";
import { defaultCategories } from "./Data/categories"; // 🔥 Imported
import "./Style/addProductForm.css";
import BasicInformation from "./FormSections/BasicInformation";
import ProductImages from "./FormSections/ProductImages";
import ProductDescription from "./FormSections/ProductDescription";
import TechnicalSpecifications from "./FormSections/TechnicalSpecifications";
import SEOSection from "./FormSections/SEOSection";
import ProductSettings from "./FormSections/ProductSettings";

function ProductForm({ newProduct, setNewProduct, handleAddProduct }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoryRef = collection(db, "categories");
        const querySnapshot = await getDocs(categoryRef);

        const fetchedCategories = querySnapshot.docs.map(
          (doc) => doc.data().name
        );

        // 🔥 Merge Default + Firestore Categories
        setCategories([
          ...new Set([...defaultCategories, ...fetchedCategories]),
        ]);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    if (!newProduct.Name) return;

    const slug = newProduct.Name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    setNewProduct((prev) => ({
      ...prev,
      Slug: slug,
    }));
  }, [newProduct.Name]);

  useEffect(() => {
    if (!newProduct.Name) return;

    setNewProduct((prev) => ({
      ...prev,
      MetaTitle: `${newProduct.Name} | Suscom Energy Solutions`,
    }));
  }, [newProduct.Name]);

  useEffect(() => {
    if (!newProduct.Name) return;

    setNewProduct((prev) => ({
      ...prev,
      MetaDescription: `Buy ${newProduct.Name} manufactured by Suscom Energy Solutions. High-quality industrial automation cable with PAN India delivery.`,
    }));
  }, [newProduct.Name]);

  // 🔹 ImgBB Image Upload Function
  const handleImageUpload = async (file) => {
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch(
        `https://api.imgbb.com/1/upload?key=30100bb2810281d7aa0ba58f8b3831f1`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {
        setNewProduct({
          ...newProduct,
          ImageURL: data.data.url,
        });
      } else {
        console.error("ImgBB Upload Failed:", data);
      }
    } catch (error) {
      console.error("Error uploading to ImgBB:", error);
    }

    setLoading(false);
  };

  return (
    <div className="add-product-form p-4 mb-2 shadow-sm rounded">

      <BasicInformation
        newProduct={newProduct}
        setNewProduct={setNewProduct}
        categories={categories}
      />

      <ProductImages
        newProduct={newProduct}
        loading={loading}
        handleImageUpload={handleImageUpload}
      />
      <ProductDescription
        newProduct={newProduct}
        setNewProduct={setNewProduct}
      />
      <TechnicalSpecifications
        newProduct={newProduct}
        setNewProduct={setNewProduct}
      />
      <SEOSection
        newProduct={newProduct}
        setNewProduct={setNewProduct}
      />
      <ProductSettings
        newProduct={newProduct}
        setNewProduct={setNewProduct}
      />

      <button
        type="button"
        className="btn btn-success w-100"
        onClick={handleAddProduct}
      >
        Add Product
      </button>

    </div>
  );
}

export default ProductForm;
