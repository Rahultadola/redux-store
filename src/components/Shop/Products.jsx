import ProductItem from './ProductItem';
import classes from './Products.module.css';

const DUMMY_PRODUCTS =  [
  {
    id: 'p1',
    title: 'Product 1',
    description: 'First product on store.',
    price: 5
  },
  {
    id: 'p2',
    title: 'Product 2',
    description: 'Second product on store.',
    price: 10
  }
]


const Products = (props) => {
  return (
    <section className={classes.products}>
      <h2>Buy your favorite products</h2>
      <ul>
        { DUMMY_PRODUCTS.map((prod) => 
          <ProductItem
            key={prod.id}
            id={prod.id}
            title={prod.title}
            price={prod.price}
            description={prod.description}
          />
        )}
        
      </ul>
    </section>
  );
};

export default Products;
