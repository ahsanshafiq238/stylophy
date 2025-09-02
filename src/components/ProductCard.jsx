import React from "react";

const ProductCard = ({ image, title, oldPrice, newPrice }) => {
    return (
        // <div className="product-card w-full max-w-[250px] bg-white shadow-md rounded-md p-4 hover:shadow-2xl transition-shadow duration-300 border border-gray-200">
        //   {/* Image Wrapper */}
        //   <div className="relative">
        //     <img
        //       src={image}
        //       alt={title}
        //       className="w-full h-[300px] object-cover rounded-md"
        //     />
        //     {/* Sale Badge */}
        //     <span className="absolute bottom-2 left-2 bg-black text-white text-xs font-semibold px-2 py-1 rounded">
        //       Sale
        //     </span>
        //   </div>

        //   {/* Product Info */}
        //   <div className="mt-3 text-center space-y-1">
        //     <h3 className="text-sm font-medium text-gray-800">{title}</h3>
        //     <div className="flex justify-center items-center gap-2">
        //       <span className="line-through text-gray-500 text-sm">{oldPrice}</span>
        //       <span className="text-black font-semibold">{newPrice}</span>
        //     </div>
        //   </div>
        // </div>
        <div className="product-card w-full bg-white shadow-md rounded-md p-4 hover:shadow-2xl transition-shadow duration-300 border border-gray-200">
            {/* Image Wrapper */}
            <div className="relative">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-48 sm:h-56 md:h-64 lg:h-72 object-cover rounded-md"
                />
                {/* Sale Badge */}
                <span className="absolute bottom-2 left-2 bg-black text-white text-xs font-semibold px-2 py-1 rounded">
                    Sale
                </span>
            </div>

            {/* Product Info */}
            <div className="mt-3 text-center space-y-1">
                <h3 className="text-xs sm:text-sm md:text-base font-medium text-gray-800">
                    {title}
                </h3>
                <div className="flex justify-center items-center gap-2">
                    <span className="line-through text-gray-500 text-xs sm:text-sm">
                        {oldPrice}
                    </span>
                    <span className="text-black font-semibold text-sm sm:text-base">
                        {newPrice}
                    </span>
                </div>
            </div>
        </div>

    );
};

export default ProductCard;
