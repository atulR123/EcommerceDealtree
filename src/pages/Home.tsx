import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '@/components/ui/ProductCard';
import { getFeaturedProducts, getNewProducts } from '@/data/products';
import { Button } from '@/components/ui/button';
import bgVideo from '@/assets/bgVideo.mp4';

const Home = () => {
  const featuredProducts = getFeaturedProducts();
  const newProducts = getNewProducts();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] sm:min-h-[70vh] md:h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 w-full h-full z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ 
              objectFit: 'cover',
              minWidth: '100%',
              minHeight: '100%',
              width: '100%',
              height: '100%',
              pointerEvents: 'none'
            }}
          >
            <source src={bgVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Light Overlay for Content Readability - Reduced opacity */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/30 pointer-events-none"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 text-center text-white px-4 sm:px-6 lg:px-8 fade-in w-full max-w-4xl mx-auto">
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed font-light text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            Discover our latest arrivals crafted with timeless elegance and modern sophistication
          </p>
          <Button
            asChild
            size="lg"
            className="bg-white text-black hover:bg-gray-100 shadow-2xl px-8 sm:px-10 md:px-12 py-4 sm:py-5 md:py-6 text-sm sm:text-base min-h-[44px] sm:min-h-[48px] font-semibold border-0 transition-all duration-300 hover:scale-105"
          >
            <Link to="/women" className="flex items-center justify-center">
              Explore Collection
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-background">
        <div className="container-luxury">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-3 sm:mb-4">Featured Selection</h2>
            <p className="text-muted-foreground text-sm sm:text-base md:text-lg px-4">
              Handpicked pieces that define luxury
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Showcase */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-secondary">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            <Link to="/women" className="group relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80"
                alt="Women's Collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 sm:p-8 md:p-12">
                <div className="text-primary-foreground">
                  <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl mb-2">Women</h3>
                  <p className="text-sm sm:text-base md:text-lg mb-3 sm:mb-4">Explore the collection</p>
                  <span className="inline-flex items-center text-xs sm:text-sm uppercase tracking-wide">
                    Shop Now <ArrowRight className="ml-2" size={14} />
                  </span>
                </div>
              </div>
            </Link>

            <Link to="/men" className="group relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&q=80"
                alt="Men's Collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 sm:p-8 md:p-12">
                <div className="text-primary-foreground">
                  <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl mb-2">Men</h3>
                  <p className="text-sm sm:text-base md:text-lg mb-3 sm:mb-4">Explore the collection</p>
                  <span className="inline-flex items-center text-xs sm:text-sm uppercase tracking-wide">
                    Shop Now <ArrowRight className="ml-2" size={14} />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-background">
        <div className="container-luxury">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-3 sm:mb-4">New Arrivals</h2>
            <p className="text-muted-foreground text-sm sm:text-base md:text-lg px-4">
              The latest additions to our collection
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-10 md:mt-12">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="px-8 sm:px-10 md:px-12 min-h-[44px] sm:min-h-[48px]"
            >
              <Link to="/women">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-secondary">
        <div className="container-luxury">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-6 sm:mb-8">The Dealtree Legacy</h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed mb-6 sm:mb-8">
              For decades, Dealtree has been synonymous with luxury, craftsmanship, and timeless style. 
              Each piece in our collection is meticulously designed and crafted in Italy, embodying the 
              perfect balance between heritage and innovation.
            </p>
            <Button
              asChild
              variant="default"
              size="lg"
              className="min-h-[44px] sm:min-h-[48px]"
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
