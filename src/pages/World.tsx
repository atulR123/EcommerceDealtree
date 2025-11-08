import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const World = () => {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container-luxury">
        {/* Hero */}
        <div className="text-center mb-24">
          <h1 className="font-serif text-5xl md:text-7xl mb-6">The Dealtree World</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Enter our universe of luxury, craftsmanship, and timeless elegance
          </p>
        </div>

        {/* Featured Stories */}
        <div className="space-y-32">
          {/* Story 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="font-serif text-4xl mb-6">Artisan Craftsmanship</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Every Dealtree piece begins in our Milan atelier, where master artisans employ 
                techniques passed down through generations. Hand-stitching, leather working, 
                and metal crafting are executed with precision and care, ensuring each product 
                meets our exacting standards.
              </p>
              <Button asChild variant="outline" size="lg">
                <Link to="/about">
                  Discover Our Heritage
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
            </div>
            <div className="order-1 lg:order-2 aspect-[4/3] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1506152983158-b4a74a01c721?w=800&q=80"
                alt="Artisan at work"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Story 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
                alt="Luxury store interior"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div>
              <h2 className="font-serif text-4xl mb-6">Global Presence</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                From our flagship store in Milan to boutiques in the world's fashion capitals, 
                Dealtree offers an unparalleled shopping experience. Each location is designed 
                to reflect our brand's sophisticated aesthetic while providing personalized 
                service to our discerning clientele.
              </p>
              <Button asChild variant="outline" size="lg">
                <Link to="/contact">
                  Find a Store
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
            </div>
          </div>

          {/* Story 3 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="font-serif text-4xl mb-6">Sustainable Luxury</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                We believe that true luxury is sustainable. Our commitment extends beyond 
                creating beautiful products—we're dedicated to ethical sourcing, environmental 
                responsibility, and supporting the communities where our materials are sourced. 
                Every decision is guided by our vision for a more sustainable future.
              </p>
              <Button asChild variant="outline" size="lg">
                <Link to="/about">
                  Our Sustainability Promise
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
            </div>
            <div className="order-1 lg:order-2 aspect-[4/3] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80"
                alt="Sustainable materials"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-32 text-center bg-secondary py-24 rounded-lg">
          <h2 className="font-serif text-4xl mb-6">Experience Dealtree</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover our collections and find the perfect pieces to complement your style
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link to="/women">Shop Women</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/men">Shop Men</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default World;
