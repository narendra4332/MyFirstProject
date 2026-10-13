import React from "react";

function ProductImages({
  newProduct,
  loading,
  handleImageUpload,
}) {
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-success text-white">
        🖼 Product Image
      </div>

      <div className="card-body">

        <input
          type="file"
          className="form-control mb-3"
          accept="image/*"
          onChange={(e) => handleImageUpload(e.target.files[0])}
        />

        {loading && (
          <p className="text-info">Uploading Image...</p>
        )}

        {newProduct.ImageURL && (
          <img
            src={newProduct.ImageURL}
            alt="Product Preview"
            className="img-thumbnail"
            style={{ maxWidth: "180px" }}
          />
        )}

      </div>
    </div>
  );
}

export default ProductImages;