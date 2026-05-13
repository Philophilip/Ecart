import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-regular-svg-icons'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Swal from 'sweetalert2'
import { addToCart } from '../redux/slices/cartSlice'
import { addToWishlist } from '../redux/slices/wishlistSlice'

function View() {

  // get id from url
  const { id } = useParams()

  // get all products from redux store
  const { allProducts } = useSelector(state => state.productReducer)

  // get wishlist data
  const userWishlist = useSelector(state => state.wishlistReducer)

  const userCart = useSelector(state => state.cartReducer)
  // state for selected product
  const [product, setProduct] = useState({})

  const dispatch = useDispatch()

  // find selected product
  useEffect(() => {
    if (allProducts?.length > 0) {
      const selectedProduct = allProducts.find(
        item => item.id == id
      )
      setProduct(selectedProduct)
    }
  }, [allProducts, id])

  // add to wishlist
  const handleWishlist = () => {
    const existingProduct = userWishlist?.find(item => item?.id == product?.id)

    if (existingProduct) {
      Swal.fire({
        title: "Sorry!!!",
        text: "Product Already in Wishlist",
        icon: "error",
        confirmButtonText: "ok"
      })

    } else {

      dispatch(addToWishlist(product))
      Swal.fire({
        title: "Successful",
        text: "Product Added to Wishlist",
        icon: "success",
        confirmButtonText: "ok"
      })
    }
  }

  //add to cart

  const handleCart = () => {
    const existingProduct = userCart?.find(item => item?.id == product?.id)
    dispatch(addToCart(product))
    if (existingProduct) {
      Swal.fire({
        title: "Successful",
        text: "Product Incremented to Cart",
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

      <div className='container my-5'>

        <div
          style={{ minHeight: "80vh" }}
          className='row pt-5 align-items-center'
        >

          {/* image section */}
          <div className='col-lg-5'>

            <img
              className="img-fluid"
              src={product?.thumbnail}
              alt=""
            />

            <div className='d-flex justify-content-evenly mt-5'>

              <button onClick={handleWishlist} className='btn btn-info'>Add to Wishlist</button>
              <button onClick={handleCart} className='btn btn-success'> Add to Cart</button>

            </div>

          </div>

          {/* details section */}
          <div className='col-lg-6'>

            <h3>{product?.title}</h3>

            <h2 className='text-danger'>
              $ {product?.price}
            </h2>

            <h4>Brand : {product?.brand}</h4>

            <h4>Category : {product?.category}</h4>

            <h4>Description :</h4>

            <p>{product?.description}</p>

            <h3 className='mt-4'>Client Reviews</h3>

            {
              product?.reviews?.length > 0 ?

                product?.reviews?.map((review, index) => (

                  <div
                    key={index}
                    className='border rounded p-2 shadow mb-3'
                  >

                    <p>
                      <span className='fw-bolder'>
                        Name :
                      </span>

                      {" "}
                      {review?.reviewerName}
                    </p>

                    <p>
                      <span className='fw-bolder'>
                        Message :
                      </span>

                      {" "}
                      {review?.comment}
                    </p>

                    <p>
                      Rating : {review?.rating}

                      <FontAwesomeIcon
                        icon={faStar}
                        className='text-warning ms-2'
                      />
                    </p>

                  </div>

                ))

                :

                <div>No Reviews</div>
            }

          </div>

        </div>

      </div>
    </>
  )
}

export default View 