import React from "react";

function ProductDescription({
  newProduct,
  setNewProduct,
}) {
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-info text-white">
        📝 Product Description
      </div>

      <div className="card-body">

        {/* Short Description */}
        <div className="mb-3">
          <label className="form-label">
            Short Description
          </label>

          <textarea
            className="form-control"
            rows="3"
            placeholder="Enter short description..."
            value={newProduct.ShortDescription}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                ShortDescription: e.target.value,
              })
            }
          />
        </div>

        {/* Applications */}
        <div className="mb-3">
          <label className="form-label">
            Applications
          </label>

          <textarea
            className="form-control"
            rows="4"
            placeholder="Example: CNC Machines, Servo Motors, Industrial Automation..."
            value={newProduct.Applications}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                Applications: e.target.value,
              })
            }
          />
        </div>

      </div>
    </div>
  );
}

export default ProductDescription;