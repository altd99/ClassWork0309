import "./ProductCard.css";

const ProductCard = ({ product, deleteProduct }) => {

  const handleDelete = () => {

    fetch(`https://dummyjson.com/products/${product.id}`, {method: "DELETE",

    }).then(() => {deleteProduct(product.id);
        
    });
  };

  return (
    <div className="product">

      <img className="product__image" src={product.thumbnail} alt={product.title}/>

      <h3 className="product__title">{product.title}</h3>

      <p className="product__price">${product.price}</p>

      <button className="product__delete" onClick={handleDelete}>Delete</button>

    </div>

  );
};

export default ProductCard;