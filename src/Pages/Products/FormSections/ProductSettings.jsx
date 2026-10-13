import React from "react";

function ProductSettings({
  newProduct,
  setNewProduct,
}) {
  return (
    <div className="card shadow-sm mb-4">

      <div className="card-header bg-dark text-white">
        ⚙ Product Settings
      </div>

      <div className="card-body">

        <div className="row">

          {/* Featured Product */}
          <div className="col-md-4 mb-3">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                checked={newProduct.Featured}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    Featured: e.target.checked,
                  })
                }
              />

              <label className="form-check-label">
                Featured Product
              </label>
            </div>
          </div>

          {/* New Arrival */}
          <div className="col-md-4 mb-3">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                checked={newProduct.NewArrival}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    NewArrival: e.target.checked,
                  })
                }
              />

              <label className="form-check-label">
                New Arrival
              </label>
            </div>
          </div>

          {/* Best Seller */}
          <div className="col-md-4 mb-3">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                checked={newProduct.BestSeller}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    BestSeller: e.target.checked,
                  })
                }
              />

              <label className="form-check-label">
                Best Seller
              </label>
            </div>
          </div>

          {/* Product Status */}
          <div className="col-md-6 mb-3">
            <label className="form-label">
              Product Status
            </label>

            <select
              className="form-control"
              value={newProduct.Status}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  Status: e.target.value,
                })
              }
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          {/* Display Order */}
          <div className="col-md-6 mb-3">
            <label className="form-label">
              Display Order
            </label>

            <input
              type="number"
              className="form-control"
              value={newProduct.DisplayOrder}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  DisplayOrder: Number(e.target.value),
                })
              }
            />
          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductSettings;