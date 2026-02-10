const Footer = () => {
  return (
    <footer className="bg-[#f5f5f5] text-[#1A2B8F]">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

       
          <div>
            <h3 className="font-semibold text-lg mb-3 text-[#1A2B8F]">
              Customer Care
            </h3>
            <ul className="space-y-1 text-sm">
              <li><a href="#" className="hover:text-[#F85606]">Help Center</a></li>
              <li><a href="#" className="hover:text-[#F85606]">How to Buy</a></li>
              <li><a href="#" className="hover:text-[#F85606]">Corporate & Bulk Purchasing</a></li>
              <li><a href="#" className="hover:text-[#F85606]">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-[#F85606]">Daraz Shop</a></li>
              <li><a href="#" className="hover:text-[#F85606]">Contact Us</a></li>
              <li><a href="#" className="hover:text-[#F85606]">Purchase Protection</a></li>
              <li><a href="#" className="hover:text-[#F85606]">Daraz Pick up Points</a></li>
            </ul>
          </div>

     
          <div>
            <h3 className="font-semibold text-lg mb-3 text-[#1A2B8F]">
              Daraz
            </h3>
            <ul className="space-y-1 text-sm">
              <li><a href="#" className="hover:text-[#F85606]">About Us</a></li>
              <li><a href="#" className="hover:text-[#F85606]">Digital Payments</a></li>
              <li><a href="#" className="hover:text-[#F85606]">Daraz Donates</a></li>
              <li><a href="#" className="hover:text-[#F85606]">Daraz Blog</a></li>
              <li><a href="#" className="hover:text-[#F85606]">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-[#F85606]">Privacy Policy</a></li>
              <li className="text-xs mt-2">NTN Number: 4012118-6</li>
              <li className="text-xs">STRN Number: 1700401211818</li>
              <li><a href="#" className="hover:text-[#F85606]">Online Shopping App</a></li>
              <li><a href="#" className="hover:text-[#F85606]">Online Grocery Shopping</a></li>
              <li><a href="#" className="hover:text-[#F85606]">Daraz Exclusive</a></li>
              <li><a href="#" className="hover:text-[#F85606]">Daraz University</a></li>
              <li><a href="#" className="hover:text-[#F85606]">Sell on Daraz</a></li>
              <li><a href="#" className="hover:text-[#F85606]">Join Daraz Affiliate Program</a></li>
            </ul>
          </div>

          
          <div className="flex">
            <div className="flex gap-2 min-w-60">
                <img className="w-13 h-13" src="/daraz.png" alt="Daraz" />
                <div>
                    <h3 className="font-semibold text-lg text-[#F85606]">
                    Happy Shopping
                    </h3>
                    <p className="text-sm mb-4">Download App</p>
                </div>
            </div>

            <div className="flex flex-col min-w-35 gap-3">
              <img src="/footer.png" alt="download" />
              <img src="/footer2.png" alt="download" />
              <img src="/footer3.png" alt="download" />
            </div>
          </div>

          {/* Spacer (matches original layout spacing) */}
          <div className="hidden lg:block"></div>

        </div>
      </div>
    </footer>
  )
}

export default Footer
