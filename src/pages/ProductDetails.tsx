




// import { useParams, useLocation, useNavigate } from "react-router-dom"
// import { useEffect, useState } from "react"
// import { Plus, Minus, ShoppingCart, Zap } from "lucide-react"
// import { useApp } from "../context/AppContext"

// export default function ProductDetails() {
//   const { id } = useParams()
//   const location = useLocation()
//   const navigate = useNavigate()
//   const { addToCart } = useApp()

//   // 👇 IMAGE PASSED FROM PRODUCT LIST
//   const imageFromList = location.state?.image

//   const [product, setProduct] = useState<any>(null)
//   const [quantity, setQuantity] = useState(1)
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     fetch(`http://localhost:5000/api/products/${id}`)
//       .then(res => res.json())
//       .then(data => {
//         setProduct(data)
//         setLoading(false)
//       })
//   }, [id])

//   if (loading) return <p className="p-6">Loading product...</p>

//   // STEP 1 — PASS STOCK TO PRODUCT DETAILS PAGE
//   const stock = product.stock || 0

//   // 🟢 STEP 2 — BLOCK INCREASING QUANTITY
//   const increaseQty = () => {
//     if (quantity >= stock) {
//       // You can replace alert with your actual showToast function
//       alert(`Only ${stock} items available`)
//       return
//     }
//     setQuantity(prev => prev + 1)
//   }

//   const decreaseQty = () => {
//     if (quantity > 1) setQuantity(prev => prev - 1)
//   }

//   const handleBuyNow = () => {
//     if (quantity <= stock) {
//       addToCart(product, quantity)
//       navigate("/checkout")
//     }
//   }

//   // ✅ FINAL IMAGE LOGIC
//   const productImage =
//     imageFromList ||
//     product.image_url ||
//     "https://dummyimage.com/400x400/e5e7eb/000000&text=GROSGO"

//   return (
//     <div className="max-w-6xl mx-auto p-6">
//       <div className="grid md:grid-cols-2 gap-10">

//         {/* IMAGE */}
//         <div className="bg-gray-100 rounded-xl flex items-center justify-center h-96">
//           <img
//             src={productImage}
//             alt={product.name}
//             className="max-h-full object-contain"
//           />
//         </div>

//         {/* DETAILS */}
//         <div>
//           <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
//           <p className="text-gray-600 mb-4">{product.description}</p>

//           <p className="text-2xl font-bold text-green-600 mb-4">
//             ₹{product.price}
//           </p>

//           {/* 🟢 STEP 3 — UPDATE AVAILABILITY TEXT DYNAMICALLY */}
//           <p className="mb-4">
//             <span className="font-semibold">Availability:</span>{" "}
//             {stock === 0 || quantity > stock ? (
//               <span className="text-red-600">Out of Stock</span>
//             ) : (
//               <span className="text-green-600">In Stock ({stock} available)</span>
//             )}
//           </p>

//           {/* QUANTITY */}
//           <div className="flex items-center gap-4 mb-6">
//             <button
//               onClick={decreaseQty}
//               className="p-2 border rounded-lg"
//               disabled={quantity <= 1}
//             >
//               <Minus size={16} />
//             </button>

//             <span className="font-bold">{quantity}</span>

//             {/* 🟢 STEP 4 — DISABLE BUTTONS WHEN STOCK EXCEEDED */}
//             <button
//               onClick={increaseQty}
//               disabled={quantity >= stock}
//               className={`p-2 border rounded-lg ${
//                 quantity >= stock ? "opacity-50 cursor-not-allowed" : ""
//               }`}
//             >
//               <Plus size={16} />
//             </button>
//           </div>

//           {/* ACTION BUTTONS */}
//           <div className="flex gap-4">
//             <button
//               onClick={() => addToCart(product, quantity)}
//               disabled={quantity > stock || stock === 0}
//               className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-green-600 hover:bg-green-700 ${
//                 (quantity > stock || stock === 0) ? "opacity-50 cursor-not-allowed" : ""
//               }`}
//             >
//               <ShoppingCart size={18} />
//               Add to Cart
//             </button>

//             <button
//               onClick={handleBuyNow}
//               disabled={quantity > stock || stock === 0}
//               className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-orange-500 hover:bg-orange-600 ${
//                 (quantity > stock || stock === 0) ? "opacity-50 cursor-not-allowed" : ""
//               }`}
//             >
//               <Zap size={18} />
//               Buy Now
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }






import { useParams, useLocation, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { Plus, Minus, ShoppingCart, Zap, ShieldCheck, Clock, RotateCcw, CreditCard } from "lucide-react"
import { useApp } from "../context/AppContext"

export default function ProductDetails() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { addToCart } = useApp()

  const imageFromList = location.state?.image
  const [product, setProduct] = useState<any>(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  // Placeholder for upselling - you can fetch real related products here later
  const [relatedProducts] = useState<any[]>([]) 

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data)
        setLoading(false)
      })
  }, [id])

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading product...</div>

  const stock = product.stock || 0

  const increaseQty = () => {
    if (quantity >= stock) {
      alert(`Only ${stock} items available`)
      return
    }
    setQuantity(prev => prev + 1)
  }

  const decreaseQty = () => {
    if (quantity > 1) setQuantity(prev => prev - 1)

  }

  const { recentlyViewed } = useApp()


  const handleBuyNow = () => {
    if (quantity <= stock && stock > 0) {
      addToCart(product, quantity)
      navigate("/checkout")
    }
  }

  const productImage = imageFromList || product.image_url || "https://dummyimage.com/400x400/e5e7eb/000000&text=GROSGO"

  return (
    /* STEP 1 — SOFT PREMIUM BACKGROUND */
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#d1fae5,white_40%)] pb-20">
      <div className="max-w-6xl mx-auto p-6">
        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* STEP 2 — PRODUCT IMAGE CARD (ELEVATED) */}
          <div className="bg-white rounded-3xl shadow-xl p-8 sticky top-6">
            <img
              src={productImage}
              alt={product.name}
              className="w-full h-[400px] object-contain rounded-xl hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* DETAILS SECTION */}
          <div>
            <h1 className="text-4xl font-extrabold mb-2 text-gray-800">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-4">
              <p className="text-3xl font-bold text-emerald-600">₹{product.price}</p>
              {/* STEP 8 — URGENCY LABEL */}
              {stock > 0 && stock <= 5 && (
                <span className="animate-pulse text-red-600 font-bold text-sm bg-red-50 px-2 py-1 rounded">
                  🔥 Only {stock} left!
                </span>
              )}
            </div>

            {/* STEP 3 — OFFER & HIGHLIGHT BADGES */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                🏷️ Best Price
              </span>
              <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                ⚡ Fast Delivery
              </span>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                🔒 Secure Checkout
              </span>
            </div>

            <div className="mb-6">
              <p className="font-semibold text-gray-700 mb-1">Availability:</p>
              {stock === 0 ? (
                <span className="text-red-600 font-bold bg-red-50 px-3 py-1 rounded-md">Out of Stock</span>
              ) : (
                <span className="text-green-600 font-bold bg-green-50 px-3 py-1 rounded-md">
                  In Stock 
                </span>
              )}
            </div>

            {/* QUANTITY SELECTOR */}
            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden bg-white">
                <button
                  onClick={decreaseQty}
                  className="p-3 hover:bg-gray-100 transition-colors disabled:opacity-30"
                  disabled={quantity <= 1}
                >
                  <Minus size={20} />
                </button>
                <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                <button
                  onClick={increaseQty}
                  disabled={quantity >= stock}
                  className="p-3 hover:bg-gray-100 transition-colors disabled:opacity-30"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={() => addToCart(product, quantity)}
                disabled={stock === 0 || quantity > stock}
                className="flex-1 flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>

              <button
                onClick={handleBuyNow}
                disabled={stock === 0 || quantity > stock}
                className="flex-1 flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-white bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Zap size={20} />
                Buy Now
              </button>
            </div>

            {/* STEP 4 — WHY BUY THIS? */}
            <div className="bg-gray-50 rounded-2xl p-5 space-y-3 border border-gray-100 mb-8">
              <p className="flex items-center gap-2 text-sm text-gray-700 font-medium">✅ 100% Fresh & Quality Checked</p>
              <p className="flex items-center gap-2 text-sm text-gray-700 font-medium">✅ Sourced from Trusted Suppliers</p>
              <p className="flex items-center gap-2 text-sm text-gray-700 font-medium">✅ Hygienic Packaging</p>
              <p className="flex items-center gap-2 text-sm text-gray-700 font-medium">✅ Easy Returns</p>
            </div>

            {/* STEP 6 — DELIVERY & PAYMENT INFO */}
            <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-10">
              <div className="flex items-center gap-2 border-b pb-2"><Clock size={16}/> 30–45 mins</div>
              <div className="flex items-center gap-2 border-b pb-2"><CreditCard size={16}/> Cash / UPI</div>
              <div className="flex items-center gap-2 border-b pb-2"><RotateCcw size={16}/> Easy Returns</div>
              <div className="flex items-center gap-2 border-b pb-2"><ShieldCheck size={16}/> 24/7 Support</div>
            </div>

            {/* STEP 5 — PRODUCT DESCRIPTION */}
            <div className="border-t pt-8">
              <h3 className="text-xl font-bold mb-3 text-gray-800">About this product</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {product.description ||
                  "Premium quality grocery item, carefully selected to ensure freshness and taste. Ideal for daily household use."}
              </p>
            </div>
          </div>
        </div>
        {recentlyViewed.length > 0 && (
  <div className="mt-12">
    <h3 className="text-xl font-bold mb-4">Recently Viewed</h3>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {recentlyViewed.slice(0, 4).map(p => (
        <div
          key={p.id}
          onClick={() => navigate(`/product/${p.id}`)}
          className="bg-white rounded-xl shadow hover:shadow-lg cursor-pointer p-3"
        >
          <img
            src={p.image}
            className="h-32 mx-auto object-contain"
          />
          <p className="font-semibold mt-2">{p.name}</p>
          <p className="text-green-600 font-bold">₹{p.price}</p>
        </div>
      ))}
    </div>
  </div>
)}


        {/* STEP 7 — FREQUENTLY BOUGHT TOGETHER */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Frequently Bought Together</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {relatedProducts.map(p => (
                <div key={p.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
                  <div className="h-32 mb-3 overflow-hidden">
                    <img src={p.image} className="h-full w-full object-contain group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="font-bold text-gray-800 truncate text-sm">{p.name}</p>
                  <p className="text-emerald-600 font-bold">₹{p.price}</p>
                  <button className="w-full mt-3 py-2 text-xs text-emerald-600 font-bold bg-emerald-50 rounded-lg hover:bg-emerald-600 hover:text-white transition-colors">
                    + Add
                  </button>
                </div>
                
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}