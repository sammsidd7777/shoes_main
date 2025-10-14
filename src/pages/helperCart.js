// src/utils/cartHelper.js

export const addToCart = async (product) => {
  try {
    const response = await addProduct(product).unwrap();

    if (!response) throw new Error("Failed to add product");

    console.log("Product added:", response);
    return response; // return so calling page can use it
  } catch (error) {
    console.error("Error adding product to cart:", error);
    throw error; // propagate error to the component
  }
};
