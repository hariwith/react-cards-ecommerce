import React from 'react'
import './Dsiplay.css'

const Dsiplay = ({image,brand,title,category,price,oldPrice,size,stock}) => {
  return (
    <div>
      <div className="container">
        <div className="cards">
          <div className="card">
            
            <img src={image} alt='loading....' />
            <p>{brand}</p>
            <b>{title}</b>
            <p> For:<b>{category}</b></p>
            <span> <b>{price}</b><span id='oldprice'>{oldPrice}</span> </span>
            <p>Size : {size}</p>
            <p>Stock: {stock}</p>
            <button>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dsiplay
