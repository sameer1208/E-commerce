import React, { useContext, useState } from "react";
import AppContext from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Address = () => {
  const { shippingAddress } = useContext(AppContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    city: "",
    state: "",
    country: "",
    pinCode: "",
    phoneNumber: "",
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const { fullName, address, city, state, country, pinCode, phoneNumber } =
    formData;
  const submitHandler = async (e) => {
    e.preventDefault();
    console.log(formData)
    const result = await shippingAddress(
      fullName,
      address,
      city,
      state,
      country,
      pinCode,
      phoneNumber,
    );
    console.log(result);
    if (result.success) {
      navigate("/checkout");
      toast.success("Welcome");
    }
    setFormData({
      fullName: "",
      address: "",
      city: "",
      state: "",
      country: "",
      pinCode: "",
      phoneNumber: "",
    });
  };

  return (
    <>
      <div
        className="container my-5 p-3"
        style={{
          border: "2px solid yellow",
          borderRadius: "10px",
        }}
      >
        <h1 className="text-center">Shipping Address</h1>
        <form className="my-3" onSubmit={submitHandler}>
          <div className="row">
            <div className="mb-3 col-md-4">
              <label htmlFor="exampleInputEmail1" className="form-label">
                Full Name
              </label>
              <input
                type="text"
                className="form-control bg-dark text-light"
                id="exampleInputEmail"
                aria-describedby="emailHelp"
                name="fullName"
                value={formData.fullName}
                onChange={onChangeHandler}
              />
            </div>
            <div className="mb-3 col-md-4">
              <label htmlFor="exampleInputEmail1" className="form-label">
                Country
              </label>
              <input
                type="text"
                className="form-control bg-dark text-light"
                id="exampleInputEmail1"
                aria-describedby="emailHelp"
                value={formData.country}
                name="country"
                onChange={onChangeHandler}
              />
            </div>
            <div className="mb-3 col-md-4">
              <label htmlFor="exampleInputPassword1" className="form-label">
                State
              </label>
              <input
                type="text"
                className="form-control bg-dark text-light"
                id="exampleInputPassword1"
                name="state"
                value={formData.state}
                onChange={onChangeHandler}
              />
            </div>
          </div>
          <div className="row">
            <div className="mb-3 col-md-4">
              <label htmlFor="exampleInputEmail1" className="form-label">
                City
              </label>
              <input
                type="text"
                className="form-control bg-dark text-light"
                id="exampleInputEmail"
                aria-describedby="emailHelp"
                name="city"
                value={formData.city}
                onChange={onChangeHandler}
              />
            </div>
            <div className="mb-3 col-md-4">
              <label htmlFor="exampleInputEmail1" className="form-label">
                Pincode
              </label>
              <input
                type="number"
                className="form-control bg-dark text-light"
                id="exampleInputEmail1"
                aria-describedby="emailHelp"
                value={formData.pinCode}
                name="pinCode"
                onChange={onChangeHandler}
              />
            </div>
            <div className="mb-3 col-md-4">
              <label htmlFor="exampleInputPassword1" className="form-label">
                Phone Number
              </label>
              <input
                type="number"
                className="form-control bg-dark text-light"
                id="exampleInputPassword1"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={onChangeHandler}
              />
            </div>
          </div>
          <div className="row">
            <div className="mb-3 ">
              <label htmlFor="exampleInputPassword1" className="form-label">
                Address Nearby
              </label>
              <textarea
                type="text"
                className="form-control bg-dark text-light"
                id="exampleInputPassword1"
                name="address"
                value={formData.address}
                onChange={onChangeHandler}
              />
            </div>
          </div>
          <div className="d-grid col-6 mx-auto my-3">
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Address;
