import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../Firebase";

function GalleryForm() {
  const [imageURL, setImageURL] = useState("");
  const [loading, setLoading] = useState(false);

  // ⭐ ImgBB Upload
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
        setImageURL(data.data.url);
      } else {
        console.error("ImgBB Upload Failed:", data);
      }
    } catch (error) {
      console.error("Error uploading to ImgBB:", error);
    }

    setLoading(false);
  };

  // ⭐ Save to Firestore
  const handleSaveImage = async () => {
    if (!imageURL) return;

    await addDoc(collection(db, "Gallery"), {
      ImageURL: imageURL,
      createdAt: new Date(),
    });

    setImageURL("");
  };

  return (
    <div className="add-product-form p-4 mb-2 shadow-sm rounded">
      {/* Image Upload */}
      <input
        type="file"
        className="form-control mb-2"
        accept="image/*"
        onChange={(e) => handleImageUpload(e.target.files[0])}
      />

      {loading && <p className="text-info">Uploading Image...</p>}

      {/* Preview */}
      {imageURL && (
        <img
          src={imageURL}
          className="img-thumbnail mb-2"
          style={{ maxWidth: "150px", borderRadius: "5px" }}
          alt="Gallery"
        />
      )}

      <button
        type="button"
        className="btn btn-success w-100"
        onClick={handleSaveImage}
        disabled={!imageURL}
      >
        Add Image
      </button>
    </div>
  );
}

export default GalleryForm;
