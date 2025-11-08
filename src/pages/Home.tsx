import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '@/components/ui/ProductCard';
import { getFeaturedProducts, getNewProducts } from '@/data/products';
import { Button } from '@/components/ui/button';

const Home = () => {
  const featuredProducts = getFeaturedProducts();
  const newProducts = getNewProducts();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image/Video Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=80"
            alt="Hero"
            className="w-full h-full object-cover opacity-60"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-primary-foreground px-4 fade-in">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6">
            Spring Collection 2024
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Discover our latest arrivals crafted with timeless elegance and modern sophistication
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-12 py-6 text-base"
          >
            <Link to="/women">
              Explore Collection
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </Button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-background">
        <div className="container-luxury">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl mb-4">Featured Selection</h2>
            <p className="text-muted-foreground text-lg">
              Handpicked pieces that define luxury
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Showcase */}
      <section className="py-24 bg-secondary">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link to="/women" className="group relative h-[600px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80"
                alt="Women's Collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-12">
                <div className="text-primary-foreground">
                  <h3 className="font-serif text-4xl mb-2">Women</h3>
                  <p className="text-lg mb-4">Explore the collection</p>
                  <span className="inline-flex items-center text-sm uppercase tracking-wide">
                    Shop Now <ArrowRight className="ml-2" size={16} />
                  </span>
                </div>
              </div>
            </Link>

            <Link to="/men" className="group relative h-[600px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&q=80"
                alt="Men's Collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-12">
                <div className="text-primary-foreground">
                  <h3 className="font-serif text-4xl mb-2">Men</h3>
                  <p className="text-lg mb-4">Explore the collection</p>
                  <span className="inline-flex items-center text-sm uppercase tracking-wide">
                    Shop Now <ArrowRight className="ml-2" size={16} />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-24 bg-background">
        <div className="container-luxury">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl mb-4">New Arrivals</h2>
            <p className="text-muted-foreground text-lg">
              The latest additions to our collection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="px-12"
            >
              <Link to="/women">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-24 bg-secondary">
        <div className="container-luxury">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-4xl md:text-5xl mb-8">The Dealtree Legacy</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              For decades, Dealtree has been synonymous with luxury, craftsmanship, and timeless style. 
              Each piece in our collection is meticulously designed and crafted in Italy, embodying the 
              perfect balance between heritage and innovation.
            </p>
            <Button
              asChild
              variant="default"
              size="lg"
            >
              <Link to="/world">Discover Our World</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
