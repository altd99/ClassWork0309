import { useState } from "react";
import "./AddProductForm.css";

const AddProductForm = ({ addProduct }) => {

  const [title, setTitle] = useState("");

  const [price, setPrice] = useState("");

  const [thumbnail, setThumbnail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      title,
      price,
      thumbnail
    };

    fetch("https://dummyjson.com/products/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(newProduct),
    })
      .then((res) => res.json())
      .then((data) => {
        addProduct(data);
        setTitle("");
        setPrice("");
      });

  };

  return (

    <form className="form" onSubmit={handleSubmit}>

      <input className="form__picture" placeholder="URL" value={thumbnail} onChange={(e) => setThumbnail(e.target.value)}/>

      <input className="form__input" placeholder="Product name" value={title} onChange={(e) => setTitle(e.target.value)}/>

      <input className="form__input" type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)}/>

      <button className="form__button" type="submit">Add</button>

    </form>


  );


};

export default AddProductForm;