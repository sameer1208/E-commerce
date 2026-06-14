import React, { useContext, useState } from "react";
import { Link, Navigate, useNavigate, useLocation } from "react-router-dom";
import AppContext from "../context/AppContext";

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const { setFilteredData, products, logout, isAuthenticated, cart } =
    useContext(AppContext);
  const location = useLocation();

  const submitHandler = (e) => {
    e.preventDefault();
    navigate(`/product/search/${searchTerm}`);
    setSearchTerm("");
  };

  const filterByCategory = (cat) => {
    setFilteredData(
      products.filter(
        (data) => data.category.toLowerCase() === cat.toLowerCase()
      )
    );
  };
  const filterByPrice = (price) => {
    setFilteredData(products.filter((data) => data.price <= price));
  };

  return (
    <>
      <div className="nav sticky-top">
        <div className="nav_bar ">
          <Link
            to="/"
            style={{ textDecoration: "none", color: "white" }}
            className="left"
          >
            <h3>Mern e-commerce</h3>
          </Link>
          <form className="search_bar" onSubmit={submitHandler}>
            <span className="material-symbols-outlined">search</span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search Products..."
            />
          </form>
          <div className="right">
            {isAuthenticated && (
              <>
                <Link
                  to={"/cart"}
                  type="button"
                  className="btn btn-primary position-relative mx-3"
                >
                  <span className="material-symbols-outlined">
                    shopping_cart
                  </span>
                  {cart?.items?.length > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                      {cart?.items?.length}
                      <span className="visually-hidden">unread messages</span>
                    </span>
                  )}
                </Link>
                <Link to={"/profile"} className="btn mx-3 btn-info">
                  Profile
                </Link>
                <button
                  className="btn btn-danger mx-3"
                  onClick={() => {
                    logout();
                    navigate("/");
                  }}
                >
                  Logout
                </button>
              </>
            )}

            {!isAuthenticated && (
              <>
                <Link to="/login" className="btn btn-secondary mx-3">
                  Login
                </Link>
                <Link to="/register" className="btn btn-info mx-3">
                  Register
                </Link>
              </>
            )}

            <div className="btn mx-3">Admin</div>
          </div>
        </div>

        {location.pathname == "/" && (
          <div className="sub_bar">
            <div className="items" onClick={() => setFilteredData(products)}>
              No filter
            </div>
            <div className="items" onClick={() => filterByCategory("mobiles")}>
              Mobiles
            </div>
            <div className="items" onClick={() => filterByCategory("laptops")}>
              Laptops
            </div>
            <div className="items" onClick={() => filterByCategory("cameras")}>
              Cameras
            </div>
            <div
              className="items"
              onClick={() => filterByCategory("headphones")}
            >
              Headphones
            </div>
            <div className="items" onClick={() => filterByPrice(15999)}>
              15999
            </div>
            <div className="items" onClick={() => filterByPrice(29999)}>
              29999
            </div>
            <div className="items" onClick={() => filterByPrice(39999)}>
              39999
            </div>
            <div className="items" onClick={() => filterByPrice(49999)}>
              49999
            </div>
            <div className="items" onClick={() => filterByPrice(59999)}>
              59999
            </div>
            <div className="items" onClick={() => filterByPrice(69999)}>
              69999
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;
