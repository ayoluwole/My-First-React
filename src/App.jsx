import React, { createContext, useContext, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate, Navigate } from "react-router-dom";

// ========== Dummy Products ==========
const products = [
  { id: 1, name: "T-Shirt", price: 20, description: "Cool cotton T-shirt", image: "https://via.placeholder.com/150" },
  { id: 2, name: "Sneakers", price: 50, description: "Comfortable sneakers", image: "https://via.placeholder.com/150" },
  { id: 3, name: "Backpack", price: 30, description: "Durable travel backpack", image: "https://via.placeholder.com/150" },
];

// ========== Contexts ==========
const AuthContext = createContext();
const CartContext = createContext();

function useAuth() {
  return useContext(AuthContext);
}

function useCart() {
  return useContext(CartContext);
}

// ========== Navbar ==========
function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();

  return (
    <nav className="p-4 bg-blue-600 text-white flex justify-between">
      <Link to="/" className="font-bold">MyStore</Link>
      <div className="flex gap-4">
        <Link to="/cart">Cart ({cart.length})</Link>
        {user ? (
          <>
            <Link to="/profile">Profile</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}

// ========== Pages ==========
function Home() {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map((p) => (
        <div key={p.id} className="border p-4 rounded-lg shadow">
          <img src={p.image} alt={p.name} className="w-full h-40 object-cover"/>
          <h2 className="text-xl font-bold">{p.name}</h2>
          <p>${p.price}</p>
          <Link to={`/product/${p.id}`} className="text-blue-500">View</Link>
        </div>
      ))}
    </div>
  );
}

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <p>Product not found</p>;

  return (
    <div className="p-6">
      <img src={product.image} alt={product.name} className="w-60 h-60" />
      <h2 className="text-2xl font-bold">{product.name}</h2>
      <p>{product.description}</p>
      <p className="text-lg font-semibold">${product.price}</p>
      <button onClick={() => addToCart(product)} className="bg-green-600 text-white px-4 py-2 mt-2 rounded">Add to Cart</button>
    </div>
  );
}

function Cart() {
  const { cart, removeFromCart } = useCart();
  const navigate = useNavigate();
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">Your Cart</h2>
      {cart.length === 0 ? <p>No items in cart</p> : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="flex justify-between border-b py-2">
              <span>{item.name} - ${item.price}</span>
              <button onClick={() => removeFromCart(index)} className="text-red-600">Remove</button>
            </div>
          ))}
          <p className="mt-4 font-bold">Total: ${total}</p>
          <button onClick={() => navigate("/checkout")} className="bg-blue-600 text-white px-4 py-2 rounded mt-2">Checkout</button>
        </>
      )}
    </div>
  );
}

function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  function handleOrder() {
    clearCart();
    alert("Order placed successfully!");
    navigate("/");
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">Checkout</h2>
      <p>Total: ${total}</p>
      <button onClick={handleOrder} className="bg-green-600 text-white px-4 py-2 rounded">Place Order</button>
    </div>
  );
}

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    signup(email, password);
    navigate("/");
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl mb-4">Signup</h2>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="border p-2 w-full mb-2" required />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="border p-2 w-full mb-2" required />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Signup</button>
    </form>
  );
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (login(email, password)) {
      navigate("/");
    } else {
      alert("Invalid credentials");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl mb-4">Login</h2>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="border p-2 w-full mb-2" required />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="border p-2 w-full mb-2" required />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Login</button>
    </form>
  );
}

function Profile() {
  const { user } = useAuth();
  return (
    <div className="p-6">
      <h2 className="text-2xl">Profile</h2>
      <p>Email: {user?.email}</p>
    </div>
  );
}

//  Providers 
function AuthProvider({ children }) {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || null);

  function signup(email, password) {
    const newUser = { email, password };
    localStorage.setItem("user", JSON.stringify(newUser));
    setUser(newUser);
  }

  function login(email, password) {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser && storedUser.email === email && storedUser.password === password) {
      setUser(storedUser);
      return true;
    }
    return false;
  }

  function logout() {
    setUser(null);
    // localStorage.removeItem("user");
  }

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart([...cart, product]);
  }
  function removeFromCart(index) {
    setCart(cart.filter((_, i) => i !== index));
  }
  function clearCart() {
    setCart([]);
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

//  Protected Route
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

//  App
export default function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}






















// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// // import LandingPage from './landing/Landingpage'
// // import Navbar from './mylanding/Navbar'
// import Hero from './mylanding/Hero'
// import { Routes, Route } from "react-router-dom";
// import FirstSection from './mylanding/FirstSection'
// import SecondSec from './mylanding/SecondSec'
// import Navbar from './piggyclone/Navbar'
// import Heroo from './piggyclone/Heroo'
// import Secone from './piggyclone/Secone'
// import Sectwo from './piggyclone/Sectwo'
// import Footer from './piggyclone/Footer'
// import Navbarr from './Boltclone/Navbarr'
// import BoltHero from './Boltclone/BoltHero'
// import SeconeB from './Boltclone/SeconeB'
// import SectwoB from './Boltclone/SectwoB'
// import Map from './Boltclone/Map'
// import SecThree from './Boltclone/SecThree'
// import LastSec from './Boltclone/LastSec'
// import HomePage from './Musica/Homepage'
// import Sidebar from './Musica/Sidebar'
// import Album from './Musica/Album'
// import Collections from './Musica/Collections'
// import LandingSection from './Classwork/LandingSection'
// import Navbarrr from './Classwork/Navbarrr'



// function App() {


//   return (
//     <div className='app'>
//           {/* <Navbar/>
//           <Hero/>
//           <FirstSection/>
//           <SecondSec/> */}


//           {/* <LandingPage/> */}

//           {/* <Navbar/>
//           <Heroo/>
//           <Secone/>
//           <Sectwo/>
//           <Footer/> */}

//           {/* <Navbarr/>
//           <BoltHero/>
//           <SeconeB/>
//           <SectwoB/>
//           <Map/>
//           <SecThree/>
//           <LastSec/> */}
          
//           {/* <Sidebar/> */}
//           {/* <Routes>
//             <Route>
//             <Route path="/" element={<HomePage/>} />
//           <Route path="/album" element={<Album/>} />
//           <Route path= "/collection" element={<Collections/>} />
//             </Route>
//           </Routes> */}

// <Navbarrr/>
// <LandingSection/>
//     </div>
//   )
// }

// export default App