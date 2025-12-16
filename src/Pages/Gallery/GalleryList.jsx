import { useState } from "react";
import Pagination from "../Products/Pagination"; // ⭐ SAME COMPONENT USE KIA

function GalleryList({ images, userRole, handleDelete }) {
  const [previewImage, setPreviewImage] = useState(null);

  // ⭐ PAGINATION STATES
  const [currentPage, setCurrentPage] = useState(1);
  const imagesPerPage = 15; // Kitni images per page dikhani hai

  const indexOfLastImage = currentPage * imagesPerPage;
  const indexOfFirstImage = indexOfLastImage - imagesPerPage;
  const currentImages = images.slice(indexOfFirstImage, indexOfLastImage);

  // ⭐ Handle Pagination Change
  const paginate = (pageNumber) => setCurrentPage(pageNumber); window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      {/* 🔹 Image Grid */}
      <div className="gallery-grid">
        {currentImages.map((img) => (
          <div key={img.id} className="gallery-card">
            <img
              src={img.ImageURL}
              alt="gallery"
              className="gallery-img"
              onClick={() => setPreviewImage(img.ImageURL)}
              style={{ cursor: "pointer" }}
            />

            {userRole === "admin" && (
              <button
                className="delete-btn btn btn-danger"
                onClick={() => handleDelete(img.id)}
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>

      {/* ⭐ PAGINATION COMPONENT (Same as Product page) */}
      <Pagination
        productsPerPage={imagesPerPage}
        totalProducts={images.length}
        paginate={paginate}
        currentPage={currentPage}
      />

      {/* ⭐ FULLSCREEN MODAL */}
      {previewImage && (
        <div className="image-modal" onClick={() => setPreviewImage(null)}>
          <span className="close-modal" onClick={() => setPreviewImage(null)}>
            &times;
          </span>
          <img src={previewImage} className="modal-content-img" alt="preview" />
        </div>
      )}
    </>
  );
}

export default GalleryList;
