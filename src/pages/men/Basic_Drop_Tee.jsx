import React from 'react'
import basic_drop_tee from '../../data/men/basic_drop_tee'
import ProductCard from "../../components/ProductCard";

const Basic_Drop_Tee = () => {
  return (
    <>
      <div>
      <h1 className="text-2xl font-bold text-center my-6">
        Men Drop Shoulder Tee Collection
      </h1>

      {/* Grid Layout */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:p-35 p-6">
        {basic_drop_tee.map((product) => (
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
    </>
  )
}

export default Basic_Drop_Tee
