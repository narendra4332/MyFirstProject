import React from "react";
import { brands } from "../Data/brands";
import { cableTypes } from "../Data/cableTypes";

function BasicInformation({
  newProduct,
  setNewProduct,
  categories,
}) {
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-primary text-white">
        📦 Basic Information
      </div>

      <div className="card-body">
        <div className="row">

          {/* Product Name */}
          <div className="col-md-6 mb-3">
            <label className="form-label">Product Name *</label>
            <input
              type="text"
              className="form-control"
              placeholder="Product Name"
              value={newProduct.Name}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  Name: e.target.value,
                })
              }
            />
          </div>

          {/* Part Number */}
          <div className="col-md-6 mb-3">
            <label className="form-label">Part Number *</label>
            <input
              type="text"
              className="form-control"
              placeholder="Part Number"
              value={newProduct.PartNumber}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  PartNumber: e.target.value,
                })
              }
            />
          </div>

          {/* Manufacturer */}
          <div className="col-md-6 mb-3">
            <label className="form-label">Manufacturer</label>
            <input
              type="text"
              className="form-control"
              value={newProduct.Manufacturer}
              readOnly
            />
          </div>
          

          {/* Compatible Brand */}
          <div className="col-md-6 mb-3">
            <label className="form-label">Compatible Brand</label>
            <select
              className="form-control"
              value={newProduct.CompatibleBrand}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  CompatibleBrand: e.target.value,
                })
              }
            >
              <option value="">Select Brand</option>

              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          {/* Compatible Series */}
          <div className="col-md-6 mb-3">
            <label className="form-label">Compatible Series</label>
            <input
              type="text"
              className="form-control"
              placeholder="MR-J4 / A6 / Sigma 7"
              value={newProduct.CompatibleSeries}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  CompatibleSeries: e.target.value,
                })
              }
            />
          </div>

          {/* Compatible Models */}
          <div className="col-md-6 mb-3">
            <label className="form-label">Compatible Models</label>
            <input
              type="text"
              className="form-control"
              placeholder="HG-KR43, HG-KR73"
              value={newProduct.CompatibleModels}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  CompatibleModels: e.target.value,
                })
              }
            />
          </div>

          {/* Category */}
          <div className="col-md-6 mb-3">
            <label className="form-label">Category</label>
            <select
              className="form-control"
              value={newProduct.Category}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  Category: e.target.value,
                })
              }
            >
              <option value="">Select Category</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Cable Type */}
          <div className="col-md-6 mb-3">
            <label className="form-label">Cable Type</label>
            <select
              className="form-control"
              value={newProduct.CableType}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  CableType: e.target.value,
                })
              }
            >
              <option value="">Select Cable Type</option>

              {cableTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Cable Length */}
          <div className="col-md-6 mb-3">
            <label className="form-label">Cable Length</label>
            <input
              type="text"
              className="form-control"
              placeholder="5 Meter"
              value={newProduct.CableLength}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  CableLength: e.target.value,
                })
              }
            />
          </div>

        </div>
      </div>
    </div>
  );
}

export default BasicInformation;