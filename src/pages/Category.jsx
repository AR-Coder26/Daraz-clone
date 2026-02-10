import { useParams, Link } from "react-router-dom"
import Footer from "../components/Footer"
import { useEffect, useState } from "react"

const Category = () => {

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

    const params = useParams()
  return (
    <>  
        <div className="w-full flex justify-center items-center mt-6">
            <div className="w-[97%]">
                <h1 className="text-2xl">Category : {params.id}</h1>
            </div>
        </div>
        <div className="flex flex-wrap gap-3 my-6 justify-center items-center ">
        {products.map((item) => item.category === params.id ? (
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
        ): null)}
        </div>
        <Footer/>
    </>
  )
}

export default Category
