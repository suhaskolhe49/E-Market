import  { useEffect } from "react";
import {ToastContainer, toast} from "react-toastify"
import Navbar from "./Navbar";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/ShopCart/productSlice";
import { addToCart } from "../features/ShopCart/cartSlice";

const ProductList = () => {
  const { items: products, status } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status]);

  const showAlert=()=>{
    toast("Added to cart",{autoClose:3000,});
  }

  if (status === "loading") return <p>Products Loading.....</p>;
  if (status === "failed") return <p>Failed to Products.Please try again</p>;
  return (
    <>
      <Navbar />
      <div className="product-list">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt="image Title" />
            <h2>
              {product.title.length > 20
                ? `${product.title.slice(0, 20)}... `
                : product.title}
            </h2>
            <p>Price : INR {product.price}</p>
            <button onClick={() => { dispatch(addToCart(product)); showAlert() }}>
              Add to Cart
              <ToastContainer/>
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductList;
