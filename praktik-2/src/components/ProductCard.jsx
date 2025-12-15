import React from "react";

const ProductCard = ({ name, price, isAvailable }) => {
  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number);
  };

  return (
    <>
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "12px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          padding: "20px",
          width: "250px",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.03)";
          e.currentTarget.style.boxShadow = "0 6px 12px rgba(0,0,0,0.15)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
        }}
      >
        <h2 style={{ color: "#222", marginBottom: "10px" }}>{name}</h2>
        {isAvailable ? (
          <p style={{ color: "#2e8b57", fontWeight: "bold", margin: 0 }}>
            {formatRupiah(price)}
          </p>
        ) : (
          <p style={{ color: "gray", margin: 0 }}>Stok Habis</p>
        )}
      </div>
    </>
  );
};

export default ProductCard;
