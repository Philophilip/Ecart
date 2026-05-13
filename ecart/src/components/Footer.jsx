import React from "react";
import { faArrowRight, faPhone, faTruck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import { faFacebookF, faInstagram, faTwitter, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";

function Footer() {
  return (
    <div
      style={{ height: "350px" }}
      className="bg-primary d-flex justify-contenet-center align-items-center flex-colum text-light"
    >
      <div className="d-flex justify-content-evenly mb-5 w-100">
        <div style={{ width: "400px" }}>
          <h3>
            <FontAwesomeIcon icon={faTruck} />E Cart
          </h3>
          <p>
            Designed to built with all the love in the world by the luminar team
            with the help of our contribution
          </p>
          <p>Licesned By Luminar</p>
          <p>Currently v.5.3.2</p>
        </div>
        <div className="d-flex flex-column">
          <h3>Links</h3>
          <Link to={"/"} className="text-light text-decoration-none">
            Home
          </Link>
          <Link to={"/wishlist"} className="text-light text-decoration-none">
            Wish List
          </Link>
          <Link to={"/cart"} className="text-light text-decoration-none">
            Cart
          </Link>
        </div>
        <div className="d-flex flex-column">
          <h3>Quides</h3>
          <Link to={"/"} className="text-light text-decoration-none">
            Bootstrap
          </Link>
          <Link to={"/wishlist"} className="text-light text-decoration-none">
            Redux
          </Link>
          <Link to={"/cart"} className="text-light text-decoration-none">
            React
          </Link>
        </div>
        <div className="d-flex flex-column">
          <h3>Contact Us</h3>
          <div className="d-flex mb-2">
            <input
              type="text"
              placeholder="Email here"
              className="form-control"
            />
            <button className="btn btn-light">
              <FontAwesomeIcon className="text-light" icon={faArrowRight} />
            </button>
          </div>
          <div className="d-flex justify-content-between align-items-center mt-4">
            <FontAwesomeIcon icon={faFacebookF} />
            <FontAwesomeIcon icon={faTwitter} />
            <FontAwesomeIcon icon={faWhatsapp} />
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faEnvelope} />
            <FontAwesomeIcon icon={faPhone} />
          </div>
          <Link to={"/"} className="text-light text-decoration-none">
            Home
          </Link>
          <Link to={"/wishlist"} className="text-light text-decoration-none">
            Wish List
          </Link>
          <Link to={"/cart"} className="text-light text-decoration-none">
            Cart
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Footer;
