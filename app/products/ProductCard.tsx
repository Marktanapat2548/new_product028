interface ProductProps {
  product: {
    id: number;
    title: string;
    price: number;
    image: string;
  };
}

const ProductCard = ({ product }: ProductProps) => {
  return (
    <div className="group bg-[#151515] rounded-[2rem] p-5 border border-white/5 shadow-2xl transition-all duration-500 hover:bg-[#1a1a1a] hover:border-amber-500/30">
      
      {/* ส่วนรูปภาพที่โค้งมนพิเศษ */}
      <div className="relative aspect-square w-full bg-white rounded-[1.5rem] overflow-hidden p-8 mb-6 transition-transform duration-500 group-hover:scale-[1.02]">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain"
        />
      </div>

     
      <div className="space-y-4">
        <div className="min-h-[3.5rem]">
          <h2 className="text-gray-200 text-sm font-medium leading-relaxed line-clamp-2 tracking-wide">
            {product.title}
          </h2>
        </div>

        
      

        <div className="flex items-center justify-between pt-2">
          <div>
            <p className="text-[10px] uppercase tracking-[0.15em] text-gray-500 mb-1">Price</p>
            <span className="text-xl font-semibold text-white">
              ${product.price.toFixed(2)}
            </span>
          </div>
          
          <button className="h-12 w-12 flex items-center justify-center bg-white text-black rounded-full transition-all duration-300 hover:bg-amber-500 hover:text-white group-hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;