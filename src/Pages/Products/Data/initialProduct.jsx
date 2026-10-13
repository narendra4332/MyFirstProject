const initialProduct = {
  // ==========================
  // Basic Information
  // ==========================
  Name: "",
  PartNumber: "",
  Manufacturer: "Suscom Energy Solutions",
  CompatibleBrand: "",
  CompatibleSeries: "",
  CompatibleModels: "",

  // ==========================
  // Category
  // ==========================
  Category: "",
  CableType: "",
  CableLength: "",

  // ==========================
  // Images
  // ==========================
  ImageFile: null,
  ImageURL: "",
  Gallery: [],

  // ==========================
  // Description
  // ==========================
  ShortDescription: "",
  FullDescription: "",

  // ==========================
  // Technical
  // ==========================
  TechnicalSpecifications: [
    {
      specification: "",
      value: "",
    },
  ],

  Applications: [],
  Features: [],

  // ==========================
  // Downloads
  // ==========================
  ProductPDF: "",

  // ==========================
  // SEO
  // ==========================
  Slug: "",
  MetaTitle: "",
  MetaDescription: "",

  // ==========================
  // Settings
  // ==========================
  Featured: false,
  NewArrival: false,
  BestSeller: false,
  Status: "Active",
  DisplayOrder: 1,
};

export default initialProduct;