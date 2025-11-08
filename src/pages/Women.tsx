import ProductCard from '@/components/ui/ProductCard';
import { getProductsByGender } from '@/data/products';
import { Gender } from '@/types';

const Women = () => {
  const products = getProductsByGender(Gender.WOMEN);

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container-luxury">
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-6xl mb-4">Women's Collection</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Elegant designs crafted for the modern woman. Discover luxury pieces that define timeless sophistication.
          </p>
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

export default Women;
