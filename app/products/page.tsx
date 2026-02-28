import ProductCard from "./ProductCard";

interface ProductItem {
  id: number;
  title: string;
  price: number;
  image: string;
}

const ProductPage = async () => {
  const res = await fetch('https://fakestoreapi.com/products?limit=10');
  const products: ProductItem[] = await res.json();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-10 md:p-20">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-light tracking-[0.2em] uppercase text-gray-100">
            Curated <span className="font-bold text-amber-500">Items</span>
          </h1>
          <div className="h-[1px] w-20 bg-amber-500 mt-4"></div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {products.map((product: ProductItem) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;