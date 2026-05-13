import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Header from "../components/Header";
import { getAllProducts } from "../redux/slices/productSlice";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBackward, faForward } from "@fortawesome/free-solid-svg-icons";

function Home() {
  const {
    loading,
    allProducts,
    error
  } = useSelector(state => state.productReducer);

  const dispatch = useDispatch();

  // pagination
  const [currentPage, setCurrentPage] = useState(1);

  const productPerPage = 8;

  const totalPages = Math.ceil(allProducts?.length / productPerPage);

  // index calculations
  const lastProductIndex = currentPage * productPerPage;
  const firstProductIndex = lastProductIndex - productPerPage;

  // current products
  const currentProducts = allProducts?.slice(
    firstProductIndex,
    lastProductIndex
  );

  useEffect(() => {
    dispatch(getAllProducts());
  }, []);

  // previous page
  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // next page
  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <>
      <Header insideHeader />

      <div className="m-5">
        {
          loading ?
            <div className="text-center my-5 p-5 fw-bolder">
              Loading...
            </div>
            :
            <div className="row pt-5">

              {
                currentProducts?.length > 0 ?

                  currentProducts?.map(product => (

                    <div className="col-md-3 mb-2" key={product?.id}>

                      <Card className="rounded shadow border">

                        <Card.Img
                          style={{ height: "250px" }}
                          variant="top"
                          src={product?.thumbnail}
                        />

                        <Card.Body className="text-center">

                          <Card.Title>
                            {product?.title}
                          </Card.Title>

                          <Link
                            to={`/product/${product?.id}`}
                            className="btn btn-primary"
                          >
                            View More
                          </Link>

                        </Card.Body>

                      </Card>

                    </div>

                  ))

                  :

                  <div className="fw-bolder">
                    Products Not Found
                  </div>
              }

            </div>
        }

        {/* pagination */}
        <div className="text-center my-4 fs-5 fw-bolder">

          <button
            className="btn"
            onClick={handlePrevious}
            disabled={currentPage === 1}
          >
            <FontAwesomeIcon icon={faBackward} />
          </button>

          {currentPage} of {totalPages}

          <button
            className="btn"
            onClick={handleNext}
            disabled={currentPage === totalPages}
          >
            <FontAwesomeIcon icon={faForward} />
          </button>

        </div>

      </div>
    </>
  );
}

export default Home;