import React from "react";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <>
      <h1>Daftar Produk</h1>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <ProductCard name="Sepatu" price={200000} isAvailable={true} />
        <ProductCard name="Tas" price={150000} isAvailable={false} />
        <ProductCard name="Pakaian" price={100000} isAvailable={true} />
      </div>
    </>
  );
}

export default App;
