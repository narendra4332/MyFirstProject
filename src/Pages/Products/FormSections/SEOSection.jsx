import React from "react";

function SEOSection({
  newProduct,
  setNewProduct,
}) {
  return (
    <div className="card shadow-sm mb-4">

      <div className="card-header bg-success text-white">
        🌐 SEO Information
      </div>

      <div className="card-body">

        <div className="row">

          {/* Product Slug */}
          <div className="col-md-12 mb-3">
            <label className="form-label">
              Product Slug
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="example-product-slug"
              value={newProduct.Slug}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  Slug: e.target.value,
                })
              }
            />
          </div>

          {/* Meta Title */}
          <div className="col-md-12 mb-3">
            <label className="form-label">
              Meta Title
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter Meta Title"
              value={newProduct.MetaTitle}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  MetaTitle: e.target.value,
                })
              }
            />
          </div>

          {/* Meta Description */}
          <div className="col-md-12 mb-3">
            <label className="form-label">
              Meta Description
            </label>

            <textarea
              rows="4"
              className="form-control"
              placeholder="Enter Meta Description..."
              value={newProduct.MetaDescription}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  MetaDescription: e.target.value,
                })
              }
            />
          </div>

        </div>

      </div>

    </div>
  );
}

export default SEOSection;