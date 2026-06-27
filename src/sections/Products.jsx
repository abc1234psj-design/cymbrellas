const productImages = import.meta.glob("../assets/products/*.{jpg,jpeg,png,webp,svg}", {
  eager: true,
  import: "default",
});

const products = Object.entries(productImages).map(([path, url]) => {
  const filename = path.split("/").pop();
  const nameWithoutExt = filename.substring(0, filename.lastIndexOf("."));
  const name = nameWithoutExt.replace(/\s+/g, " ").trim();
  return {
    name,
    image: url,
  };
});

const loopProducts = [...products, ...products];

export default function Products() {
  return (
    <section
      id="products"
      className="bg-[#FFF8EF] py-20 px-6"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center mb-12">
          <span className="inline-block rounded-full border border-[#1D2740] bg-[#0FB4F5] px-5 py-2 text-xs font-semibold tracking-[0.35em] text-white shadow-[3px_3px_0px_#1D2740]">
            HANDPICKED
          </span>

          <h2 className="mt-5 text-4xl font-bold text-[#1D2740]">
            Our Products
          </h2>

          <p className="mt-4 text-lg text-[#6F768A]">
            A scrolling showcase of the cakes and custom treats we create.
          </p>
        </div>

        <div className="overflow-hidden pb-4">
          <div className="products-marquee flex w-max gap-[30px] pr-2">
            {loopProducts.map((product, index) => (
              <article
                key={`${product.name}-${index}`}
                className="
                  relative
                  w-[220px]
                  shrink-0
                  rounded-[26px]
                  border-[3px]
                  border-[#1D2740]
                  bg-white
                  shadow-[5px_5px_0px_#1D2740]
                  p-4
                "
              >
                <div className="aspect-[4/5] overflow-hidden rounded-[18px] border-2 border-[#1D2740] bg-[#F5F7FB]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>

                <h3 className="mt-4 text-lg font-bold text-[#1D2740] text-center leading-tight">
                  {product.name}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

