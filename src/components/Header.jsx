const Header = () => {
  return (
    <header className="bg-[#f85606] w-full">
        <div className="ml-[45%]">
            <ul className="flex text-white text-[12px] font-sans gap-11">
                <li><a href="#">SAVE MORE ON APP</a></li>
                <li><a href="#">SELL ON DARAZ</a></li>
                <li><a href="#">HELP & SUPPORT</a></li>
                <li><a href="#">LOGIN</a></li>
                <li><a href="#">SIGN UP</a></li>
                <li><a href="#">زبان تبدیل کری</a></li>
            </ul>
        </div>
        <div className="flex justify-center items-center pt-4 pb-8 gap-10">
            <img className="w-34" src="/logo.png" alt="logo" />
            <div className="flex justify-center items-center ">
                <input type="text" className="w-150 p-3 bg-white " placeholder="Search in Daraz"/>
                <img src="/search.png" alt="search" className="h-12 p-2 bg-[#ffe1d2]" />
            </div>
            <img src="/cart.png" alt="cart" className="h-10 -translate-x-6" />
        </div>
    </header>
  )
}

export default Header
