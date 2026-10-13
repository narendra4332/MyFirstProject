import React from "react";

function TechnicalSpecifications({
    newProduct,
    setNewProduct,
}) {
    const handleAddSpecification = () => {
        setNewProduct({
            ...newProduct,
            TechnicalSpecifications: [
                ...newProduct.TechnicalSpecifications,
                {
                    specification: "",
                    value: "",
                },
            ],
        });
    };
    const handleSpecificationChange = (index, field, value) => {
        const updatedSpecifications = [...newProduct.TechnicalSpecifications];

        updatedSpecifications[index][field] = value;

        setNewProduct({
            ...newProduct,
            TechnicalSpecifications: updatedSpecifications,
        });
    };
    const handleDeleteSpecification = (index) => {
        const updatedSpecifications = [...newProduct.TechnicalSpecifications];

        updatedSpecifications.splice(index, 1);

        setNewProduct({
            ...newProduct,
            TechnicalSpecifications: updatedSpecifications,
        });
    };
    return (
        <div className="card shadow-sm mb-4">
            <div className="card-header bg-warning">
                ⚙ Technical Specifications
            </div>

            <div className="card-body">

                {/* Table Header */}
                <div className="row fw-bold mb-2">
                    <div className="col-md-5">
                        Specification
                    </div>

                    <div className="col-md-5">
                        Value
                    </div>

                    <div className="col-md-2 text-center">
                        Action
                    </div>
                </div>

                {/* Dynamic Rows */}
                {newProduct.TechnicalSpecifications.map((item, index) => (
                    <div className="row mb-3" key={index}>

                        <div className="col-md-5">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Example : Conductor"
                                value={item.specification}
                                onChange={(e) =>
                                    handleSpecificationChange(
                                        index,
                                        "specification",
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        <div className="col-md-5">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Example : Copper"
                                value={item.value}
                                onChange={(e) =>
                                    handleSpecificationChange(
                                        index,
                                        "value",
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        <div className="col-md-2 text-center">
                            <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => handleDeleteSpecification(index)}
                                disabled={newProduct.TechnicalSpecifications.length === 1}
                            >
                                ❌
                            </button>
                        </div>

                    </div>
                ))}

                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleAddSpecification}
                >
                    + Add Specification
                </button>

            </div>
        </div>
    );
}

export default TechnicalSpecifications;