import ProductCard from "./ProductCard";
import pureOilImage from "../assets/pure-oil.jpg";
import turmericImage from "../assets/turmeric.jpg";
import chiliImage from "../assets/chili-powder.jpg";
import corianderImage from "../assets/coriander.jpg";

const Products = () => {
  const products = [
    {
      name: "Pure Cooking Oil",
      description: "100% pure and natural cooking oil extracted from premium quality seeds. Perfect for all cooking needs.",
      price: "$12.99",
      image: pureOilImage,
      rating: 5
    },
    {
      name: "Turmeric Powder",
      description: "Fresh ground turmeric powder with rich golden color and authentic flavor. Premium quality from organic farms.",
      price: "$8.49",
      image: turmericImage,
      rating: 5
    },
    {
      name: "Red Chili Powder",
      description: "Vibrant red chili powder with perfect heat and flavor balance. Made from carefully selected red chilies.",
      price: "$6.99",
      image: chiliImage,
      rating: 4
    },
    {
      name: "Coriander Powder",
      description: "Freshly ground coriander powder with aromatic fragrance. Essential spice for authentic Indian cooking.",
      price: "$7.49",
      image: corianderImage,
      rating: 5
    }
  ];

  return (
    <section id="products" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="bg-gradient-primary bg-clip-text text-transparent">Premium</span> Products
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully curated collection of authentic spices and pure oils, 
            sourced directly from trusted farmers and producers.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              name={product.name}
              description={product.description}
              price={product.price}
              image={product.image}
              rating={product.rating}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;