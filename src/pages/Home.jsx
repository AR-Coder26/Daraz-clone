import Carousel from "../components/Carousel"
import Categories from "../components/Categories"
import Products from "../components/Products"
import Footer from "../components/Footer"

const Home = () => {
  return (
    <>
      <Carousel/>
      <div className="flex justify-center items-center w-full mt-10">
        <div className="w-[90%] flex flex-col">
          <h1 className="text-2xl">Categories</h1>
          <Categories/>
        </div>
      </div>
      <div className="flex justify-center items-center w-full mt-10">
        <div className="w-[90%] flex flex-col">
          <h1 className="text-2xl">Products</h1>
          <Products/>
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default Home
