import React from "react";

import Header from "../components/Header";

import Card from "react-bootstrap/Card";

import { Link } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faCartPlus,
  faHeartCircleXmark
} from "@fortawesome/free-solid-svg-icons";

import { useDispatch, useSelector } from "react-redux";

import Swal from "sweetalert2";

import {
  removeWishlist
} from "../redux/slices/wishlistSlice";

import {
  addToCart
} from "../redux/slices/cartSlice";

function Wishlist() {

  const dispatch = useDispatch()

  // wishlist data
  const userWishlist = useSelector(
    state => state.wishlistReducer
  )

  // cart data
  const userCart = useSelector(
    state => state.cartReducer
  )

  // add to cart
  const handleCart = (product) => {

    const existingProduct = userCart?.find(
      item => item?.id == product?.id
    )

    // add product to cart
    dispatch(addToCart(product))

    // optional:
    // remove from wishlist after adding to cart
    dispatch(removeWishlist(product?.id))

    // alerts
    if (existingProduct) {

      Swal.fire({
        title: "Successful",
        text: "Product Quantity Incremented",
        icon: "success",
        confirmButtonText: "ok"
      })

    } else {

      Swal.fire({
        title: "Successful",
        text: "Product Added to Cart",
        icon: "success",
        confirmButtonText: "ok"
      })

    }

  }

  return (
    <>
      <Header />

      <div className="container my-5">

        {
          userWishlist?.length > 0 ?

            <>

              <h1 className="pt-5 text-primary">
                User Wishlist
              </h1>

              <div className="row pt-5">

                {
                  userWishlist?.map(product => (

                    <div
                      key={product?.id}
                      className="col-md-3 mb-3"
                    >

                      <Card className="rounded shadow border h-100">

                        <Card.Img
                          style={{
                            height: "250px",
                            objectFit: "cover"
                          }}
                          variant="top"
                          src={product?.thumbnail}
                        />

                        <Card.Body className="text-center d-flex flex-column justify-content-between">

                          <Card.Title>
                            {product?.title}
                          </Card.Title>

                          <div className="d-flex justify-content-evenly mt-3">

                            {/* remove wishlist */}
                            <button
                              onClick={() =>
                                dispatch(
                                  removeWishlist(product?.id)
                                )
                              }
                              className="btn text-danger fs-4"
                            >

                              <FontAwesomeIcon
                                icon={faHeartCircleXmark}
                              />

                            </button>

                            {/* add to cart */}
                            <button
                              onClick={() =>
                                handleCart(product)
                              }
                              className="btn text-success fs-4"
                            >

                              <FontAwesomeIcon
                                icon={faCartPlus}
                              />

                            </button>

                          </div>

                        </Card.Body>

                      </Card>

                    </div>

                  ))
                }

              </div>

            </>

            :

            <div
              style={{ height: "100vh" }}
              className="d-flex flex-column justify-content-center align-items-center"
            >

              <img
                className="w-25"
                src="https://bexcart.com/assets/images/empty-cart.gif"
                alt="Empty Wishlist"
              />

              <h1>Your Wishlist is Empty!!</h1>

              <Link
                to={'/'}
                className="btn btn-primary mt-3"
              >
                Add More
              </Link>

            </div>
        }

      </div>

    </>
  )
}

export default Wishlist