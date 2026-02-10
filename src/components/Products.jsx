import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Products = () => {

    let [products, setProducts] = useState([])

    const dataFetch = async () => {
        try{
            let response = await fetch("https://fakestoreapi.com/products");
            let data = await response.json()
            setProducts(data)
        }catch(error){
            console.log(`error : ${error}`)
        }
    }

    useEffect(
        () => {
            dataFetch()
        },[])
    
    
  return (
    <div className="flex flex-wrap gap-4 mt-2 justify-center items-center ">
      {products.map((item) => (
        <Link to={`/products/${item.id}`}>
            <div className="w-50 h-82 hover:cursor-pointer  bg-white">
                <div className="flex flex-col gap-2" key={item.id}>
                    <img className="w-full min-h-50 max-h-50" src={item.image} alt="product image" />
                    <div className="flex flex-col gap-1 p-2.5">
                        <h1 className="h-10 text-sm line-clamp-2">{item.title}...</h1>
                        <h1 className="text-orange-500 text-lg">Rs.{item.price * 100}</h1>
                        <div className="flex gap-1 text-md">
                        <p className="text-gray-500">⭐{item.rating.rate}</p>
                        <p className="text-gray-500">({item.rating.count})</p>
                        </div>
                    </div>
                    
                </div>
            </div>
        </Link>
      ))}
    </div>
  )
}

export default Products
