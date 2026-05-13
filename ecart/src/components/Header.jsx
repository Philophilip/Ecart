import React from 'react'
import { Navbar, Nav, Container, Badge } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { faHeart, faTruck } from '@fortawesome/free-regular-svg-icons'
import { faCartPlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useDispatch, useSelector } from 'react-redux'
import { searchProduct } from '../redux/slices/productSlice'

function Header({ insideHeader }) {

  const dispatch = useDispatch()
  // wishlist data
  const userWishlist = useSelector(state => state.wishlistReducer)

  // cart data
  const userCart = useSelector(state => state.cartReducer)

  return (

    <Navbar expand="lg" className="bg-primary fixed-top">

      <Container>

        {/* logo */}
        <Navbar.Brand>

          <Link
            to={'/'}
            className='text-light text-decoration-none fw-bold'
          >

            <FontAwesomeIcon icon={faTruck} className='me-2' />

            ECart

          </Link>

        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">

          <Nav className="ms-auto align-items-center">

            {/* search */}
            {
              insideHeader &&

              <Nav.Item className='me-3'>

                <input
                  type="text"
                  className='form-control'
                  placeholder='Search here...'

                  onChange={e =>
                    dispatch(searchProduct(e.target.value))
                  }
                />

              </Nav.Item>
            }

            {/* wishlist */}
            <Link
              to={'/wishlist'}
              className='text-light text-decoration-none fw-bold me-3'
            >

              <FontAwesomeIcon
                icon={faHeart}
                className='text-danger me-1'
              />

              Wishlist

              <Badge pill bg="secondary" className='ms-1'>
                {userWishlist?.length}
              </Badge>

            </Link>

            {/* cart */}
            <Link to={'/cart'} className='text-light text-decoration-none fw-bold'>
            <FontAwesomeIcon icon={faCartPlus} className='text-danger me-1'/>
              Cart
              <Badge pill bg="secondary" className='ms-1'>{userCart?.length}</Badge>

            </Link>

          </Nav>

        </Navbar.Collapse>

      </Container>

    </Navbar>

  )
}

export default Header