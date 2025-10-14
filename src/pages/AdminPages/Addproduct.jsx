import React, { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { } from "../../css/Admin CSS/AddProduct.css";
const ProductForm = ({onClose}) => {
  const [uploadedImgs, setUploadedImgs] = useState([]);
  const { register, handleSubmit, control, reset } = useForm({
    defaultValues: {
      productName: "",
      productDescription: "",
      productCategory: "Shoes",
      gender: "Unisex",
      productPrice: 0,
      discountPrice: 0,
      productImg: [],
      sizes: [{ size: "", stock: 0 }],
      colors: [{ name: "", hexCode: "", images: [] }],
      isFeatured: false,
      isNewArrival: false,
      isBestSeller: false,
      isOnDiscount: false,
      rating: 0,
      reviewsCount: 0,
      brand: "Adidas",
    },
  });

  const categories = [
    "Running Shoes",
    "Sports Shoes",
    "Casual Shoes",
    "Formal Shoes",
    "Boots",
    "Sandals",
    "Slippers",
    "Sneakers",
    "Loafers",
    "Dress Shoes",
    "Hiking Shoes",
    "Waterproof Shoes",
    "Kids Shoes",
    "Comfort Shoes",
    "Luxury Shoes",
    "Outdoor Shoes"
  ];

  const { fields: sizeFields, append: addSize } = useFieldArray({
    control,
    name: "sizes",
  });

  const { fields: colorFields, append: addColor } = useFieldArray({
    control,
    name: "colors",
  });

  const handleImgUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("Img", file);

    try {
      const res = await fetch("http://localhost:5000/products/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Image upload failed");

      const data = await res.json();
      console.log(data?.files[0]?.filename, "img")

      setUploadedImgs((prev) => [...prev, data?.files[0]?.filename]); // store URL for preview
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };


  const onSubmit = async (data) => {
    try {
      // Prepare final payload
      const finalData = { ...data, productImg: uploadedImgs };

      const res = await fetch("http://localhost:5000/products/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      });

      if (!res.ok) {
        const errorResponse = await res.json();
        throw new Error(errorResponse.message || "Failed to save product");
      }

      const result = await res.json();
      console.log("✅ Product created:", result);

      reset();
      setUploadedImgs([]);
      alert("✅ Product created successfully!");
    } catch (err) {
      console.error("❌ Error creating product:", err);
      alert("❌ " + err.message);
    }
  };



  return (
    <form onSubmit={handleSubmit(onSubmit)} className="product-form">
    <span>  <h2>Add Product</h2>     <button className="" onClick={onClose}>✖</button></span>

      {/* Upload Box */}
      <div className="upload-box">
        <label htmlFor="fileUpload">
          <div className="upload-placeholder">
            <i className="fa fa-image"></i>
            <p>Click or Drag image here</p>
          </div>
        </label>
        <input
          id="fileUpload"
          type="file"
          style={{ display: "none" }}
          onChange={handleImgUpload}
        />
      </div>

      <div className="preview">
        {uploadedImgs.map((url, idx) => (
          // console.log(url,"url")
          <img key={idx} src={`http://localhost:5000/images/${url}`} alt="preview" id={url + idx} />
        ))}
      </div>

      {/* Fields */}
      <input {...register("productName")} placeholder="Product Name" required />
      <textarea {...register("productDescription")} placeholder="Description" required />

      <select {...register("productCategory")} className="form-select">
        <option value="">Select Category</option>
        {categories.map((cat, i) => (
          <option key={i} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <select {...register("gender")}>
        <option value="Men">Men</option>
        <option value="Women">Women</option>
        <option value="Kids">Kids</option>
        <option value="Unisex">Unisex</option>
      </select>



      <label htmlFor="">productPrice</label>
      <input type="number" {...register("productPrice")} placeholder="Price" required />discountPrice
      <label htmlFor=""></label>
      <input type="number" {...register("discountPrice")} placeholder="Discount Price" />

      {/* Sizes */}
      <h3>Sizes</h3>
      {sizeFields.map((field, i) => (
        <div key={field.id} className="inline-inputs">
          <input {...register(`sizes.${i}.size`)} placeholder="Size (e.g. M, 9 UK)" />
          <input type="number" {...register(`sizes.${i}.stock`)} placeholder="Stock" />
        </div>
      ))}
      <button type="button" onClick={() => addSize({ size: "", stock: 0 })}>+ Add Size</button>

      {/* Colors */}
      <h3>Colors</h3>
      {colorFields.map((field, i) => (
        <div key={field.id} className="inline-inputs">
          <input {...register(`colors.${i}.name`)} placeholder="Color Name" />
          <input type="color" {...register(`colors.${i}.hexCode`)} />
          <input type="file" {...register(`colors.${i}.images`)} multiple />
        </div>
      ))}
      <button type="button" onClick={() => addColor({ name: "", hexCode: "#000000", images: [] })}>+ Add Color</button>

      {/* Checkboxes */}
      <label><input type="checkbox" {...register("isFeatured")} /> Featured</label>
      <label><input type="checkbox" {...register("isNewArrival")} /> New Arrival</label>
      <label><input type="checkbox" {...register("isBestSeller")} /> Best Seller</label>
      <label><input type="checkbox" {...register("isOnDiscount")} /> On Discount</label>

      <label htmlFor="rating">rating</label>
      <input type="number" {...register("rating")} placeholder="Rating" min="0" max="5" />
      <label htmlFor="">review </label>
      <input type="number" {...register("reviewsCount")} placeholder="Reviews Count" />
      <label htmlFor="">brand</label>
      <input {...register("brand")} placeholder="Brand" />

      {/* Action Buttons */}
      <div className="form-buttons">
        <button type="submit" className="btn save">Save</button>
        <button type="button" className="btn save-add">Save & Add Another</button>
        <button type="button" className="btn cancel">Cancel</button>
      </div>
    </form>

  );
};

export default ProductForm;
