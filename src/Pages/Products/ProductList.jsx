// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import "./Style/productList.css";

// function ProductList({
//   products,
//   role,
//   addToCart,
//   handleDeleteProduct,
//   setEditingProduct,
//   editingProduct,
//   handleEditProduct,
//   addedProducts,
//   setAddedProducts,
// }) {
//   const [fullscreenImage, setFullscreenImage] = useState(null);

//   return (
//     <div className="product-list-container">
//       {products && products.length > 0 ? (
//         <div className="product-grid">
//           {products.map((product) => (
//             <Link
//               key={product.id}
//               to={`/product/${product.Slug}`}
//               className="product-card-link"
//               style={{
//                 textDecoration: "none",
//                 color: "inherit",
//               }}
//             >
//               <div className="product-card">
//                 <img
//                   src={product.ImageURL}
//                   alt={product.Name}
//                   className="product-image"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     e.stopPropagation();
//                     setFullscreenImage(product.ImageURL);
//                   }}
//                   style={{ cursor: "pointer" }}
//                 />

//                 <h3 className="product-name">{product.Name}</h3>

//                 {role !== "admin" ? (
//                   <div className="product-buttons">
//                     <button
//                       className="btn btn-primary"
//                       onClick={(e) => {
//                         e.preventDefault();
//                         window.location.href = `/product/${product.Slug}`;
//                       }}
//                     >
//                       View Details
//                     </button>

//                     <a
//                       href={`https://wa.me/917697451009?text=Hello, I need quotation for ${product.Name}`}
//                       target="_blank"
//                       rel="noreferrer"
//                       className="btn btn-success"
//                       onClick={(e) => e.stopPropagation()}
//                     >
//                       Get Quote
//                     </a>
//                   </div>
//                 ) : (
//                   <div className="admin-controls">
//                     <button
//                       className="btn btn-success"
//                       onClick={(e) => {
//                         e.preventDefault();
//                         e.stopPropagation();
//                         setEditingProduct(product);
//                       }}
//                     >
//                       Edit
//                     </button>

//                     <button
//                       className="btn btn-danger"
//                       onClick={(e) => {
//                         e.preventDefault();
//                         e.stopPropagation();
//                         handleDeleteProduct(product.id);
//                       }}
//                     >
//                       Delete
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </Link>
//           ))}
//         </div>
//       ) : (
//         <h2 className="text-center">
//           No products available
//         </h2>
//       )}

//       {/* Fullscreen Image */}
//       {fullscreenImage && (
//         <div
//           className="fullscreen-overlay"
//           onClick={() => setFullscreenImage(null)}
//         >
//           <img
//             src={fullscreenImage}
//             alt="Product"
//             className="fullscreen-image"
//           />
//         </div>
//       )}

//       {/* Edit Product Modal */}
//       {editingProduct && (
//         <div className="edit-product-modal">
//           <h3>Edit Product</h3>

//           <input
//             type="text"
//             value={editingProduct.Name}
//             onChange={(e) =>
//               setEditingProduct({
//                 ...editingProduct,
//                 Name: e.target.value,
//               })
//             }
//             className="w-full p-2 mb-3 border border-gray-300 rounded-md"
//           />

//           <input
//             type="file"
//             accept="image/*"
//             onChange={(e) => {
//               const file = e.target.files[0];

//               if (file) {
//                 const reader = new FileReader();

//                 reader.onloadend = () => {
//                   setEditingProduct({
//                     ...editingProduct,
//                     ImageFile: file,
//                     ImageURL: reader.result,
//                   });
//                 };

//                 reader.readAsDataURL(file);
//               }
//             }}
//             className="w-full p-2 mb-3 border border-gray-300 rounded-md bg-white"
//           />

//           <button
//             className="btn btn-success me-2"
//             onClick={handleEditProduct}
//           >
//             Save
//           </button>

//           <button
//             className="btn btn-dark"
//             onClick={() => setEditingProduct(null)}
//           >
//             Cancel
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default ProductList;