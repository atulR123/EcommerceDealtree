import { Link } from 'react-router-dom';
import { Product } from '@/types';
import { formatPrice } from '@/utils/format';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link
      to={`/product/${product.slug}`}
      className="group block"
    >
      <div className="image-zoom-container aspect-[3/4] mb-4 bg-gray-100">
        <img
          src={product.images[0]}
          alt={product.name}
          className="image-zoom w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="space-y-1 sm:space-y-1.5">
        <h3 className="font-serif text-base sm:text-lg group-hover:text-accent transition-colors line-clamp-2">
          {product.name}
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground">{product.category}</p>
        <p className="text-sm sm:text-base font-medium">{formatPrice(product.price)}</p>
        
        {product.new && (
          <span className="inline-block text-xs uppercase tracking-wide text-accent mt-1">
            New Arrival
          </span>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;
