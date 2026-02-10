import { BrowserRouter, Routes , Route } from "react-router-dom"
import Home from "./pages/Home"
import Category from "./pages/Category"
import ProductDetail from "./pages/ProductDetail"
import Header from "./components/Header"



function App() {


  return (
    <>
      <BrowserRouter>
        <Header/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/categories/:id" element={<Category/>}/>
          <Route path="/products/:id" element={<ProductDetail/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
