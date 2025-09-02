import React from "react";
import ProductCard from "../../components/ProductCard";
import basic_tee from "../../data/men/basic_tee";


const Basic_Tee = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-center my-6">
        Men Basic Tee Collection
      </h1>

      {/* Grid Layout */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:p-35 p-6">
        {basic_tee.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            title={product.title}
            oldPrice={product.oldPrice}
            newPrice={product.newPrice}
          />
        ))}
      </div>
    </div>
  );
};

export default Basic_Tee;
