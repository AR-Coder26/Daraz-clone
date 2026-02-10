import { useState, useEffect } from "react";
import { Link } from "react-router-dom";


const Categories = () => {

  let [category, setCategory] = useState([])
  
      const dataFetch = async () => {
          try{
              let response = await fetch("https://fakestoreapi.com/products/categories");
              let data = await response.json()
              setCategory(data)
          }catch(error){
              console.log(`error : ${error}`)
          }
      }
  
      useEffect(
          () => {
              dataFetch()
          },[])

  return (
    
      <div className="bg-white mt-2 overflow-hidden flex">
        {category.map((i, id) => (
          <Link className="flex w-full" to={`/categories/${i}`}>
            <div key={id} className="w-full text-xl hover:cursor-pointer hover:shadow-[0px_0px_6px] h-14 shadow-black/80 shadow-[0px_0px_2px] flex justify-center items-center">
              {i}
            </div>
          </Link>
        ))}
      </div>
  )
}

export default Categories
