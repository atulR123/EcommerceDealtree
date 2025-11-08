import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { ArrowLeft, Heart, Share2 } from 'lucide-react';
import { getProductBySlug, PRODUCTS } from '@/data/products';
import { formatPrice } from '@/utils/format';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/ui/ProductCard';

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || '');
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');

  if (!product) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-serif text-3xl mb-4">Product not found</h2>
          <Button asChild>
            <Link to="/women">Return to Shopping</Link>
          </Button>
        </div>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container-luxury">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center text-sm mb-8 hover:text-accent transition-colors"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Collection
        </Link>

        {/* Product Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          {/* Images */}
          <div>
            <div className="aspect-[3/4] mb-4 bg-gray-100">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square border-2 ${
                    selectedImage === index ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="font-serif text-4xl mb-2">{product.name}</h1>
            <p className="text-2xl mb-6">{formatPrice(product.price)}</p>

            <div className="mb-8">
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-8">
                <label className="block text-sm font-medium mb-3">Select Size</label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 border transition-all ${
                        selectedSize === size
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border hover:border-primary'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add to Bag */}
            <div className="flex gap-4 mb-8">
              <Button size="lg" className="flex-1">
                Add to Shopping Bag
              </Button>
              <Button size="lg" variant="outline">
                <Heart size={20} />
              </Button>
              <Button size="lg" variant="outline">
                <Share2 size={20} />
              </Button>
            </div>

            {/* Product Details */}
            <div className="border-t border-border pt-8">
              <h3 className="text-lg font-medium mb-4">Product Details</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {product.details.map((detail, index) => (
                  <li key={index}>• {detail}</li>
                ))}
              </ul>
            </div>

            {/* Shipping & Returns */}
            <div className="border-t border-border pt-8 mt-8">
              <h3 className="text-lg font-medium mb-4">Shipping & Returns</h3>
              <p className="text-sm text-muted-foreground">
                Free shipping on orders over $500. Returns accepted within 30 days of purchase.
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="font-serif text-3xl mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
