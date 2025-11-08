import ProductCard from '@/components/ui/ProductCard';
import { getProductsByCategory } from '@/data/products';
import { ProductCategory } from '@/types';

const Jewelry = () => {
  const products = getProductsByCategory(ProductCategory.JEWELRY);

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container-luxury">
        {/* Hero Banner */}
        <div className="relative h-[400px] mb-16 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=1920&q=80"
            alt="Fine Jewelry Collection"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="text-center text-primary-foreground">
              <h1 className="font-serif text-5xl md:text-6xl mb-4">Fine Jewelry</h1>
              <p className="text-lg md:text-xl">
                Exquisite pieces crafted with precious metals and gems
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Jewelry;
