import React, { useContext, useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { CartProcess, ClearCart, GetCarts } from "../../Helper/MyCart";
import axios from "axios";
import withReactContent from "sweetalert2-react-content";
import { ConfigContext } from "../../Context/ConfigContext";
import Swal from "sweetalert2";
import { useTranslation } from 'react-i18next';

const Checkout = () => {
  const { apiURL, gdcURL, UpdateCartList, lang, token } = useContext(ConfigContext);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const [cartItems, setCartItems] = useState([]);
  const [coupon, setCoupon] = useState(localStorage.getItem("coupon"));
  const [customersAddresses, setCustomersAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState([]);
  const [placeOrderLoading, setPlaceOrderLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState(null);

  const MySwal = withReactContent(Swal);
  const location = useLocation();
  useEffect(() => {

  }, [location])
  useEffect(() => {
    getCustomerAddresses();
  }, []);
  useEffect(() => {
    fetchCartDataFromLocalStorage();
  }, [paymentMethod])
  const fetchCartDataFromLocalStorage = async () => {

    if (localStorage.getItem('business_id')) {

      // const { coupon, selectedAddress } = { coupon, selected_address: selectedAddress };

      if (coupon) {
        localStorage.setItem("coupon", coupon);
      }

      try {
        var carts = GetCarts();

        if (carts) {
          var address = { "postal_code": selectedAddress.pincode, "city_name": selectedAddress.city, "address": selectedAddress.complete_address, "country_code": "SA", "country_name": selectedAddress.country }

          const response = await axios.get(`${gdcURL}/Orders/GetCart`, {
            params: {
              currency: localStorage.getItem('currency') ?? 'aed',
              lang: lang,
              business_id: localStorage.getItem("business_id") || 0,
              carts: JSON.stringify(carts),
              coupon: coupon,
              address: JSON.stringify(address),
              request_payment_method: paymentMethod
            },
          });

          const data = response.data.data;
          if (data) {
            setCartItems(data);
            setCoupon(coupon);
          }
        }
      } catch (err) {
        // console.log("LoadCart err", err);
      }
    }
  };

  const getCustomerAddresses = async () => {
    try {
      const business_id = localStorage.getItem("business_id");
      const headers = { token: token, Accept: "application/json", "Content-Type": "application/json", };

      const response = await axios.get(
        `${apiURL}/Account/GetAddresses?business_id=${business_id}`,
        { headers }
      );

      const data = response.data;

      if (data.success) {
        setCustomersAddresses(data.data);

        setSelectedAddress(data.data.find((item) => item.selected === 1));
        fetchCartDataFromLocalStorage();
      } else {
        localStorage.setItem('token', '');
        localStorage.setItem('business_id', '');
        localStorage.setItem('email_address', '');
        localStorage.setItem('first_name', '');
        localStorage.setItem('mobile_number', '');
        navigate('/Signup')
      }
    } catch (error) {
      // console.log("Oops Something Went Wrong", error);
    }
  };

  const handlePlaceOrder = async () => {
    if (placeOrderLoading) {
      return false;
    }
    const carts = GetCarts();
    const requestData = {
      lang: lang,
      business_id: Number(localStorage.getItem('business_id')),
      address_id: selectedAddress ? selectedAddress.address_id : 0,
      carts: JSON.stringify(carts),
      coupon: coupon,
      currency: localStorage.getItem('currency'),
      address_id: customersAddresses[0].address_id,
      payment_method: paymentMethod,
      source_info: {
        ip: "192.168.5.100",
        device: "MAC",
        country: "India",
      },
    };

    try {
      setPlaceOrderLoading(true);
      const response = await axios.post(`${apiURL}/Carts/Checkout`, requestData, {
        headers: {
          'token': token,
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      });

      const data = response.data;

      if (data.success === false) {
        setPlaceOrderLoading(false);
      }
      if (data.success === true) {

        ClearCart();
        UpdateCartList(GetCarts());
        if (paymentMethod === 'cod') {
          // Navigate within the app
          navigate(`/OrderInformation/${data.secret_order_id}`, { replace: true });
        } else {
          // Redirect to external payment URL
          window.history.replaceState(null, '', '/');
          window.location.href = `https://pay.ghayar.com/pay?order_id=${data.secret_order_id}&origin=ghayar.com&order_uid=${data.secret_order_id}`;
        }


      }
    } catch (error) {
      setPlaceOrderLoading(false);
      // console.error("Error placing order:", error);
    }
  };

  const dir = localStorage.getItem('dir');
  let Cart = cartItems && cartItems.items && Array.isArray(cartItems.items) && cartItems.items.length > 0;

  return (
    <main className="main main-test">
      <div className="container-fluid checkout-container">
        <nav aria-label="breadcrumb" className="breadcrumb-nav">
          <ol className="breadcrumb" dir={dir}>
            <li className="breadcrumb-item">
              <NavLink to={'/Cart'}>{t('shopping_cart')}</NavLink>
            </li>
            <li className="breadcrumb-item">
              <NavLink to={'/Checkout'}>{t('checkout')}</NavLink>
            </li>
            <li className="breadcrumb-item">
              <NavLink to="#">{t('order_details')}</NavLink>
            </li>
          </ol>
        </nav>


        <div className="row">
          <div className="col-lg-8" >
            <div style={{ display: localStorage.getItem('business_id') === '' ? 'none' : '' }}>
              <p><h2 className="step-title" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>{t('shipping_address')}</h2></p>
              <div className="cart-summary p-2" style={{ borderRadius: "2%" }}>
                {customersAddresses.length > 0 ? (
                  <div className="container-fluid">
                    <NavLink to={`/MyAccount/Addresses?backUrl=${window.location.href}`} className="text-primary" >
                      <div className="row">
                        <div className="col-md-1 mt-2">
                          <i className="sicon-location-pin h2 ml-4"></i>
                        </div>
                        <div className="col-md-9">
                          <div className="card-body" style={{ minHeight: 'unset' }}>

                            <div key={selectedAddress.address_id} style={{ lineHeight: "30px" }} >
                              <div className="h5 mb-0"> {selectedAddress.first_name} {selectedAddress.last_name} </div>
                              <div className="mt-0">
                                {selectedAddress.complete_address},
                                {selectedAddress.pincode}, {selectedAddress.city},
                                {selectedAddress.state}, {selectedAddress.country}
                              </div>
                              {selectedAddress.mobile_number_2 && selectedAddress.mobile_number_2 > 0 ?
                                <div>
                                  <p> {selectedAddress.mobile_number_2}{" "}
                                    {/* <span className="text-primary"> {"Verify now"} </span>  */}
                                  </p>
                                </div> : <></>}
                            </div>

                          </div>
                        </div>
                        <div className="col-md-1 mt-2">
                          <NavLink to={`/MyAccount/Addresses?backUrl=${window.location.href}`} className="text-primary" > <i className="fa fa-edit"></i> </NavLink>
                        </div>
                      </div>
                    </NavLink>
                  </div>
                ) : (
                  <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100px', padding: '24px' }}>

                    <NavLink to={`/MyAccount/Addresses?backUrl=${window.location.href}`}>{t('add_new_address')}</NavLink>

                  </div>
                )}
              </div>
            </div>

            <div className="col-lg-12">
              <p> <h2 className="step-title" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>{t("your_order")}</h2></p>

              <div
                className="cart-summary p-2"
                style={{ borderRadius: "2%" }}
              >
                <div className="mt-0">
                  <h5 style={{ padding: '5px 10px', marginBottom: '0px' }}>{t('order_summary')} ({cartItems &&
                    cartItems.items && cartItems.items.length}) </h5>
                </div>
                <div className="row">
                  {cartItems &&
                    cartItems.items &&
                    Array.isArray(cartItems.items) &&
                    cartItems.items.length > 0 &&
                    cartItems.items.map((item, index) => (
                      <>
                        <div className="col-lg-6">
                          <div className="d-flex"
                            style={{ padding: "1rem 1rem" }} >
                            {/* <img
                                  src={`${apiURL}/public/placeholder_category.jpeg`}
                                  alt="product"
                                  style={{ width: "90px", height: "auto" }}
                                /> */}
                            <div className="product-default" style={{ marginBottom: '0rem' }} data-animation-name="fadeInRightShorter">
                              <figure>
                                <NavLink aria-current="page" className="active" to={item.item_url}>
                                  {/* <img src={`${apiURL}/public/placeholder_category.jpeg`} width="50" height="auto" alt="product" /> */}
                                  <img
                                    onError={({ currentTarget }) => {
                                      currentTarget.onerror = null;
                                      currentTarget.src = "https://ghayar.ae/assets/images/prodefault.jpg";

                                    }}
                                    src={item.item_img_url} alt={item.item_title} style={{ width: "110px", height: "auto" }} />

                                </NavLink>

                              </figure>
                              {/* <div className="product-details"><div className="category-list"><NavLink aria-current="page" className="product-category active" to={"/Results/137/Filter-Oil">15601BZ030</a></div><h3 className="product-title"><NavLink aria-current="page" className="active" to={"/Results/137/Filter-Oil">6096</a></h3><h3 className="product-title" style="display: none;"><NavLink aria-current="page" className="active" to={"/Results/137/Filter-Oil">43366</a></h3><h3 className="product-title"><NavLink aria-current="page" className="active" to={"/Results/137/Filter-Oil">Filter Oil</a></h3><div className="ratings-container"><div className="product-ratings"><span className="ratings" style="width: 80%;"></span><span className="tooltiptext tooltip-top"></span></div></div><div className="price-box"><del className="old-price">43.51</del><span className="product-price">43.51</span></div><div className="product-action"><NavLink title="wishlist" aria-current="page" className="btn-icon-wish active" to={"/Results/137/Filter-Oil"><i className="icon-heart"></i></a><button className="btn-icon btn-add-cart"><i className="fa fa-arrow-right"></i><span>ADD TO CART</span></button><NavLink title="Quick View" className="btn-quickview" to={"/Part/6096/43366/Filter_Oil/15601BZ030"><i className="fas fa-external-link-alt"></i></a></div></div></div> */}
                            </div>
                            <div className=" ml-3 text-dark">

                              <div className="show-items">({index + 1}) {item.item_title}</div>
                              <span className="h6 ">{item.display_price}</span>
                            </div>
                          </div>
                        </div>

                      </>
                    ))}
                  <div className="col-lg-12">
                    {/* <h5 className="" style={{ padding: "5px 1rem" }}>Delivery by <span className="text-success">Tomorrow</span></h5> */}
                    {/* <div className="border border-danger ml-3 mr-3">
                              <h5>Free Delivered By Tomorrow</h5>
                          </div> */}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-12">
              <p><h2 className="step-title" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>{t('payment')}</h2></p>
              <div className="cart-summary p-2 table-responsive" style={{ textAlign: dir === 'rtl' ? 'right' : 'left', borderRadius: "2%" }}>
                <table className="table table-bordered" dir={dir}>
                  <tr><td style={{ paddingLeft: '20px', padding: '20px' }} onClick={() => setPaymentMethod('online')}>
                    <div className="form-check">
                      <input checked={paymentMethod === 'online' ? true : false} style={{ transform: 'scale(1.5)', marginTop: '7px' }} className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault1" />
                      <label className="form-check-label" style={dir === 'rtl' ? { marginRight: '20px' } : { marginLeft: '20px' }} htmlFor="flexRadioDefault1">
                        <h3>{t('online_payment')}</h3>
                      </label>
                    </div>
                  </td></tr>
                  {/* <tr><td style={{paddingLeft: '20px', padding: '20px'}} onClick={() => setPaymentMethod('tabby')}>
                    <div className="form-check">
                      <input checked={paymentMethod === 'tabby'?true:false} style={{transform:'scale(1.5)', marginTop: '7px'}} className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault1" />
                      <label className="form-check-label" style={dir === 'rtl'?{marginRight: '20px'}:{marginLeft: '20px'}} htmlFor="flexRadioDefault1">
                        <h3>{t('tabby')}</h3>
                      </label>
                    </div>
                    </td></tr> */}
                  {
                    cartItems && cartItems.cod_applicable &&
                    <tr><td style={{ paddingLeft: '20px', padding: '20px' }} onClick={() => setPaymentMethod('cod')}>
                      <div className="form-check">
                        <input checked={paymentMethod === 'cod' ? true : false} style={{ transform: 'scale(1.5)', marginTop: '7px' }} className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault1" />
                        <label className="form-check-label" style={dir === 'rtl' ? { marginRight: '20px' } : { marginLeft: '20px' }} htmlFor="flexRadioDefault1">
                          <h3>{t('cash_on_delivery')}</h3>
                        </label>
                      </div>
                    </td></tr>
                  }

                </table>
              </div>
            </div>
          </div>

          {/* End .col-lg-8 */}
          <div className="col-lg-4">
            <p><h2 className="step-title" dir={dir} style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>{t('order_summary')}</h2></p>
            <div className="cart-summary p-3 mb-1" style={{ borderRadius: "3%", textAlign: dir === 'rtl' ? 'right' : 'left', direction: dir }} >
              <h5 style={{ lineHeight: "1.5 rem", marginBottom: "0px", marginLeft: "10px", }} > {t("order_details")} </h5>
              <table className="table table-totals mb-0">
                {Cart &&
                  cartItems.items.map((item, index) => (
                    <tr key={item.item_id}>
                      <td className="custom-light">
                        {index + 1}. {item.item_title} x {item.item_qty}
                      </td>
                      <td className="float-right">
                        {item.total_display_price}
                      </td>
                    </tr>
                  ))}
              </table>
              {Cart && (
                <>
                  <table className="table table-totals mb-0">
                    <tbody>
                      <tr style={{ border: "none", marginBottom: "0px" }}>
                        <td style={{ textAlign: dir === 'rtl' ? 'right' : 'left', }}>{t("sub_total")}</td>
                        <td style={{ textAlign: dir !== 'rtl' ? 'right' : 'left', }} className="custom-dark">
                          <span>{cartItems.sub_total_display}</span>
                        </td>
                      </tr>
                      {
                        cartItems.free_shipping ?
                          <tr style={{ border: "none", marginBottom: "0px" }}>
                            <td style={{ textAlign: dir === 'rtl' ? 'right' : 'left', }}>{t("shipping")}</td>
                            <td style={{ textAlign: dir !== 'rtl' ? 'right' : 'left', }} >
                              <div className="alert-success" style={{ padding: '5px', width: '100%', textAlign: 'center', border: '2px dotted', }}>{t('free_shipping_all_over_nation')}</div>
                            </td>
                          </tr>
                          :
                          <tr style={{ border: "none", marginBottom: "0px" }}>
                            <td style={{ textAlign: dir === 'rtl' ? 'right' : 'left', }}>{t("shipping")}</td>
                            <td style={{ textAlign: dir !== 'rtl' ? 'right' : 'left', }} >
                              <span>{cartItems.display_shipping_cost}</span>
                            </td>
                          </tr>
                      }
                      {paymentMethod === 'cod' && cartItems.cod_applicable &&
                        <tr style={{ border: "none", marginBottom: "0px" }}>
                          <td style={{ textAlign: dir === 'rtl' ? 'right' : 'left', }}>{t("cod")}</td>
                          <td style={{ textAlign: dir !== 'rtl' ? 'right' : 'left', }} >
                            <span>{cartItems.cod_charges > 0 ? cartItems.display_cod_charges : <div className="alert-success" style={{ padding: '5px', width: '100%', textAlign: 'center', border: '2px dotted', }}>{t('cash_on_delivery_free')}</div>}</span>
                          </td>
                        </tr>
                      }

                      {localStorage.getItem("coupon") &&
                        cartItems.total_saving && (
                          <tr>
                            <td>{t('total_saving')} <span className="text-success alert-success" style={{ padding: "1px 5px", border: "1px dashed", }} > {localStorage.getItem("coupon")} </span></td>
                            <td className="custom-dark">
                              <span className="text-success">
                                - {cartItems.total_saving_display}
                              </span>

                            </td>
                          </tr>
                        )}
                    </tbody>
                    <tfoot>
                      <tr>
                        <td>{t("grand_total")}</td>
                        <td className="custom-dark">
                          <span>{cartItems.grand_total_display}</span>
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </>
              )}
            </div>
            <div className="checkout-methods">
              {
                localStorage.getItem('business_id') === '' ?
                  <span className="alert alert-danger">Please login or create account before place order</span>
                  : <div></div>
              }
              {
                paymentMethod &&
                <button
                  type="button"
                  style={{ borderRadius: "3%" }}
                  to={"/Checkout"}
                  disabled={localStorage.getItem('business_id') === '' ? true : false}
                  className={placeOrderLoading === true ? "btn btn-block btn-default" : "btn btn-block btn-primary"}
                  onClick={handlePlaceOrder}
                >
                  {placeOrderLoading === true ? "Please wait..." : t("place_order")}

                </button>
              }

              {
                !paymentMethod &&
                <button
                  type="button"
                  style={{ borderRadius: "3%" }}
                  to={"/Checkout"}
                  disabled={true}
                  className={placeOrderLoading === true ? "btn btn-block btn-default" : "btn btn-block btn-primary"}

                >
                  {placeOrderLoading === true ? "Please wait..." : t("place_order")}

                </button>
              }

            </div>
            <div className="text-dark" dir={dir} style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
              <div className="mt-2">
                {(" ")}<i className="fas fa-solid fa-lock mr-1"></i>{(" ")}
                <strong className="" style={{ color: 'grey' }}>{t("security_and_privacy")}</strong>
              </div>
              <div className="mt-1">
                {t("checkout_safe")}
              </div>
            </div>
          </div>

          {/* End .col-lg-4 */}
        </div>
        {/* End .row */}
      </div>
      {/* End .container */}
    </main>
  );

}

export default Checkout;
