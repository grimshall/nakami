import Link from "next/link";

export default function ProductCard({ product, promotions }) {

  const activePromotion = promotions.find(
  (promo) =>
    promo.active &&
    promo.products?.includes(product.id)
);

let discountedPrice = product.price;

if (activePromotion?.type === "10% Discount") {

  discountedPrice =
    product.price * 0.9;

}

if (activePromotion?.type === "20% Discount") {

  discountedPrice =
    product.price * 0.8;

}

  return (
    <Link href={`/product/${product.id}`}>

      <div className="group cursor-pointer">

        {/* IMAGE */}
        <div className="overflow-hidden bg-[#f5f5f5]">

          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[500px] object-cover group-hover:scale-[1.02] transition duration-500"
          />

        </div>

        {/* INFO */}
        <div className="pt-5 space-y-1">

          <h3 className="text-[15px] font-medium uppercase tracking-wide">
            {product.name}
          </h3>

          <p className="text-[13px] text-gray-500 uppercase">
            {product.brand}
          </p>

<div className="flex items-center gap-3 mt-2">

{activePromotion?.active ? (

  <>

    <p className="text-red-500 font-semibold">
      RM {discountedPrice.toFixed(0)}
    </p>

    <p className="text-gray-400 line-through text-sm">
      RM {product.price}
    </p>

  </>

) : (

  <p className="font-semibold">
    RM {product.price}
  </p>

)}

</div>

{activePromotion?.active && (

  <div className="mt-3 inline-block bg-red-500 text-white text-xs px-3 py-1 rounded-full">

    {activePromotion.type}

  </div>

)}
        </div>

      </div>

    </Link>
  );
}