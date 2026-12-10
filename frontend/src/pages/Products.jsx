import { useEffect, useState } from "react";
import axios from "axios";

const Products = () => {
  const [product, setProducts] = useState([]);

  const getProduct = async () => {
    const res = await axios.get("http://localhost:3000/api/product/get-all");
    console.log(res.data.product);
    
    setProducts(res.data.product);
  };

  useEffect(() => {
    getProduct();
  }, []);

  return (
  <>
  ff
  </>
  );
};

export default Products;
