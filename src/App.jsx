import React from 'react'
import Dsiplay from './Components/Dsiplay/Card/Dsiplay'
import Data from './Components/Data/Data.jsx'
import './App.css'

const App = () => {
  
  return (
    <div>
      <div className="app-container">
      {Data.map((e,i)=>{

        let {image,brand,title,category,price,oldPrice,size,stock} = e
        return (

          <Dsiplay key={i} image={image} brand={brand} title={title} category={category} price={price} oldPrice={oldPrice} size={size} stock={stock} />
        )
      })}
      </div>
    </div>
  )
}

export default App
