import React, { useState } from "react";
import "./Body.css";

const products = [
  {
    id: 1,
    title: "Princess Dress",
    price: 2000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgMInkJ8pbMGCCYD7oL1N-ko4ZWPBG53yZRA&s",
    alt: "Dress-1",
  },
  {
    id: 2,
    title: "Fashion choodi set",
    price: 1000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJgZ12d0OpS2cm6uJr2Ydm8iTkEqV2Ms4T2A&s",
    alt: "Dress-2",
  },
  {
    id: 3,
    title: "Lehenga Set",
    price: 3000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-UUHsBx3WTP-eB8mzTWbnpHFIJoW6YTpNkQ&s",
    alt: "Dress-3",
  },
  {
    id: 4,
    title: "Bridal Saree",
    price: 5000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfR-2Z6h9EC_pveSjChHZdNA-ohHAfzT2HUPPe0pNxfA&s",
    alt: "Dress-4",
  },
  {
    id: 5,
    title: "Hijab",
    price: 500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1fZQ8HbypKQRoIl4JPz4RPQ9nD2fMrxhnlA&s",
    alt: "Hijab",
  },
  {
    id: 7,
    title: "Brush",
    price: 299,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFNR7OSevz39w2AqXPJ3uLufR46BbnhucT4w&s",
    alt: "Brushes",
  },
  {
    id: 8,
    title: "Foundation",
    price: 300,
    image: "https://nanshy.com/cdn/shop/articles/The-11-Types-of-Foundation.webp?v=1736609799&width=1100",
    alt: "foundation",
  },
  {
    id: 9,
    title: "Lipstick",
    price: 499,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtARHyhoq8Ule_ZxiacaRKvJxCp--O1OEMCw&s",
    alt: "lipstick",
  },
  {
    id: 10,
    title: "Compact",
    price: 200,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjrglfN8GAnGmc8OQuBItDfAiu0YHYTtRmzw&s",
    alt: "compact",
  },
  {
    id: 11,
    title: "Hair Straightener",
    price: 2000,
    image: "data:image/jpeg;base64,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",
    alt: "hair-straightener",
  },
  
  {
    id: 13,
    title: "Smart Watch",
    price: 4999,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvJR1ncfqnAIU20tHbKFfxAUMISNXbKIgDQQ&s",
    alt: "smart-watch",
  },
  {
    id: 14,
    title: "Bluetooth Speaker",
    price: 2599,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZBM3RhHG9ocunkS4hc6017sPuYQdCMim6mQ&s",
    alt: "bluetooth-speaker",
  },
  {
    id: 15,
    title: "Gaming Mouse",
    price: 1299,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3Qa4Q6lX5o0EV_kPJjIRVnjniG_r-p5BV0w&s",
    alt: "gaming-mouse",
  },
  {
    id: 16,
    title: "iphone",
    price: 100000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8-kOLu7xn2ZC8xjp3XYaGIHWOOB3bHzb6XA&s",
    alt: "power-bank",
  },

  {
    id: 16,
    title: "Portable Power Bank",
    price: 899,
    image: "data:image/jpeg;base64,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",
    alt: "power-bank",
  },
];

function Body() {
  const [cart, setCart] = useState(() => {
    if (typeof window !== "undefined") {
      return JSON.parse(localStorage.getItem("cart")) || [];
    }
    return [];
  });

  const addToCart = (product) => {
    const nextCart = [...cart, product];
    setCart(nextCart);
    localStorage.setItem("cart", JSON.stringify(nextCart));
    alert(`${product.title} successfully added to cart`);
  };

  const removeFromCart = (indexToRemove) => {
    const nextCart = cart.filter((_, index) => index !== indexToRemove);
    setCart(nextCart);
    localStorage.setItem("cart", JSON.stringify(nextCart));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <div className="products">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <img src={product.image} alt={product.alt} />
            <h3>{product.title}</h3>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h2>Cart</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <ul>
              {cart.map((item, index) => (
                <li key={`${item.id}-${index}`}>
                  <span className="cart-item-info">
                    {item.title} - ₹{item.price}
                  </span>
                  <button
                    className="cart-remove"
                    onClick={() => removeFromCart(index)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
            <p className="cart-total">Total: ₹{total}</p>
          </>
        )}
      </div>
    </>
  );
}

export default Body;
