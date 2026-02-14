import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const [api, setApi] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setApi(data);
      } catch (error) {
        console.log("Error:", error);
      }
    };

    fetchData();
  }, [id]);


  if (!api) {
    return <h2>Loading product details...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product Details</h2>

      <img
        src={api.thumbnail}
        alt={api.title}
        style={{ width: "300px", height: "300px", objectFit: "cover" }}
      />

      <h2>{api.title}</h2>
      <p><strong>Price:</strong> ₹{api.price}</p>
      <p><strong>Brand:</strong> {api.brand}</p>
      <p><strong>Category:</strong> {api.category}</p>
      <p><strong>Description:</strong> {api.description}</p>
    </div>
  );
}

export default ProductDetails;
