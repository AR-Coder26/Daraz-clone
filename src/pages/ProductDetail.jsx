import { useParams } from "react-router-dom"
import Footer from "../components/Footer"
import { useEffect, useState } from "react"

const ProductDetail = () => {
    const param = useParams()

    let [products, setProducts] = useState([])

    const dataFetch = async () => {
        try{
            let response = await fetch(`https://fakestoreapi.com/products/${param.id}`);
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
    <div className="flex flex-col justify-center items-center bg-[#f5f5f5]">
        <div className="flex gap-10 bg-white w-[95%] p-6 m-6">
            <div>
                <img className="w-90 h-90" src={products.image} alt="product image" />
            </div>
            <div className="flex flex-col gap-6">
                <h1 className="text-2xl max-w-150">{products.title}</h1>
                <h1 className="text-lg text-gray-400 max-w-150">{products.description}</h1>
                <div className="flex gap-2 text-md">
                    <p className="text-[#1A2B8F]">Rating :</p>
                    <p className="text-gray-500">⭐{products.rating?.rate}</p>
                    <p className="text-gray-500">({products.rating?.count})</p>
                </div>
                <hr />
                <h1 className="text-orange-500 text-3xl">Rs. {products.price * 100}</h1>
                <div className="flex gap-4">
                <button className="px-20 py-2 text-xl bg-blue-400 text-white hover:cursor-pointer">Buy Now</button>
                <button className="px-20 py-2 text-xl bg-orange-500 text-white hover:cursor-pointer">Add to Cart</button>
                
            </div>
            </div>
        </div>
        <Footer/> 
    </div>
  )
}

export default ProductDetail
