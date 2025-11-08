const About = () => {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container-luxury">
        {/* Hero */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h1 className="font-serif text-5xl md:text-6xl mb-6">About Dealtree</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            A legacy of luxury, craftsmanship, and timeless elegance
          </p>
        </div>

        {/* Image */}
        <div className="aspect-[21/9] mb-16 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80"
            alt="Dealtree atelier"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Story */}
        <div className="max-w-3xl mx-auto space-y-8 text-lg text-muted-foreground leading-relaxed">
          <p>
            Founded on the principles of excellence and innovation, Dealtree has been at the forefront 
            of luxury fashion for decades. Our commitment to craftsmanship and attention to detail is 
            evident in every piece we create.
          </p>

          <p>
            Each Dealtree collection is meticulously designed in our Milan atelier, where tradition 
            meets contemporary style. Our artisans employ time-honored techniques passed down through 
            generations, ensuring that every garment, accessory, and piece of jewelry meets our 
            uncompromising standards.
          </p>

          <p>
            We source only the finest materials from around the world—from Italian leather to Japanese 
            silk—to create pieces that not only look beautiful but stand the test of time. Sustainability 
            and ethical production are at the heart of our philosophy, as we believe true luxury respects 
            both people and planet.
          </p>

          <p className="text-foreground font-medium">
            Dealtree is more than a brand—it's a celebration of artistry, heritage, and the enduring 
            pursuit of perfection.
          </p>
        </div>

        {/* Values */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center">
            <h3 className="font-serif text-2xl mb-4">Craftsmanship</h3>
            <p className="text-muted-foreground">
              Every piece is handcrafted by master artisans using traditional techniques perfected over generations.
            </p>
          </div>
          <div className="text-center">
            <h3 className="font-serif text-2xl mb-4">Quality</h3>
            <p className="text-muted-foreground">
              We source the world's finest materials to create products that exemplify luxury and durability.
            </p>
          </div>
          <div className="text-center">
            <h3 className="font-serif text-2xl mb-4">Sustainability</h3>
            <p className="text-muted-foreground">
              Our commitment to ethical production and environmental responsibility guides every decision we make.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
