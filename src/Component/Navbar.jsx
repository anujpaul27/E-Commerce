import { Suspense, useContext, useRef, useState } from "react";
import { Link } from "react-router";
import SearchCard from "../Search/SearchCard";
import { Context } from "../ContextAPI/Context";

export default function Navbar() {
  const [inputValue, setInputValue] = useState(null)
  const { user, loading } = useContext(Context)


  const handleSearch1 = useRef(null)

  function handleSearch() {
    handleSearch1.current.showModal()
  }

  function closeModal() {
    handleSearch1.current.close();
  }

  const ProductInfo = async () => {
    const res = await fetch(`https://dummyjson.com/products/search?q=${inputValue}`)
    const data = await res.json()
    return data
  }

  const Products = ProductInfo()



  return (
    <div className="navbar bg-base-700  shadow-lg  top-0 z-50">
      <div className="navbar-start">

        {/* Search Modal  */}
        <dialog ref={handleSearch1} className="modal text-center ">
          <div className="modal-box">
            <h1 className="btn btn-ghost mb-2  mx-auto  normal-case text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              TrendyCart
            </h1>
            <form method="dialog">
              <input onChange={(e) => setInputValue(e.target.value)} type="text" className="input" placeholder="Search Product " />
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
            </form>
            <Suspense fallback={<span className="loading h-screen loading-spinner text-primary"></span>}>
              <SearchCard Products={Products} closeModal={closeModal}></SearchCard>
            </Suspense>
          </div>
        </dialog>

        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            <Link to={'/'}>Home</Link>
            <li><a>Shop</a></li>
            <li><a>Categories</a></li>
            <li><a>Deals</a></li>
          </ul>
        </div>
        <Link to={'/'} className="btn btn-ghost normal-case text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          TrendyCart
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2">
          <li><Link className="text-base" to={'/'}>Home</Link></li>
          <li><a className="text-base">Shop</a></li>
          <li tabIndex={0}>
            <details>
              <summary className="text-base">Categories</summary>
              <ul className="p-2 bg-base-100 rounded-t-none">
                <li><a>Electronics</a></li>
                <li><a>Fashion</a></li>
                <li><a>Home & Living</a></li>
                <li><a>Beauty</a></li>
              </ul>
            </details>
          </li>
          <li><a className="text-base">Deals</a></li>
        </ul>
      </div>

      <div className="navbar-end lg:gap-2">
        <label className="swap swap-rotate btn btn-ghost btn-circle">
          <input type="checkbox" className="theme-controller" value="dark" />
          {/* sun icon */}
          <svg className="swap-on fill-current w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
          </svg>
          {/* moon icon */}
          <svg className="swap-off fill-current w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
          </svg>
        </label>

        {/* Search Icon */}
        <button onClick={handleSearch} className="btn btn-ghost btn-circle">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>

        {/* Cart Icon  */}
        <Link to={'add-to-cart'}>
          <button className="btn  btn-ghost btn-circle indicator">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="badge badge-xs  lg:badge-sm indicator-item badge-secondary">0</span>
          </button>
        </Link>

        {/* profile */}
        {
          loading ?
            <div>Loading...</div> :

            user ?
              <div className="dropdown dropdown-end">
                < label tabIndex={0} className="btn btn-md lg:btn-lg btn-ghost btn-circle avatar">
                  <div className="w-10 rounded-full">
                    <img src="https://ui-avatars.com/api/?name=Raju&background=random" alt="avatar" />
                  </div>
                </label>
                <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
                  <li> <Link to={'/profile'}>Profile</Link> </li>
                  <li><a>Orders</a></li>
                  <li><a>Wishlist</a></li>
                  <li><a>Settings</a></li>
                  <li><Link to={'/logout'} >Logout</Link></li>
                </ul>
              </div>
              :
              <div>
                <Link to={'/login'} className="btn btn-success">Login</Link >
              </div>
        }

      </div >
    </div >
  );
}