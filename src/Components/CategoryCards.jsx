import React from "react";
import { Link } from "react-router-dom";
import { productCategories } from "./Data/productCategories";

function CategoryCards() {
  return (
    <div className="row mb-5">

      {productCategories.map((cat) => (

        <div
          key={cat.slug}
          className="col-lg-4 col-md-6 mb-4"
        >

          <Link
            to={`/category/${cat.slug}`}
            className="text-decoration-none"
          >

            <div className="card shadow-sm h-100 border-0">

              <div className="card-body text-center p-4">

                <h5 className="fw-bold">
                  {cat.name}
                </h5>

                <p className="text-muted">
                  View Products →
                </p>

              </div>

            </div>

          </Link>

        </div>

      ))}

    </div>
  );
}

export default CategoryCards;