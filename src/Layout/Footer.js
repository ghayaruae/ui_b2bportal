
import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';
import XIcon from '@mui/icons-material/X';
import InstagramIcon from '@mui/icons-material/Instagram';
import { ToastContainer } from 'react-toastify';
import { useTranslation } from 'react-i18next';

import { ConfigContext } from '../Context/ConfigContext';
import Config from '../appConfig';
import useIsMobile from '../Helper/useIsMobile';

const Footer = () => {
  const { t } = useTranslation();
  const dir = localStorage.getItem('dir');
  const isMobile = useIsMobile(768);

  const { currency } = useContext(ConfigContext);

  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };

  return (
    <footer
      className="footer darkColor"
      style={{
        textAlign: isMobile ? 'center' : '',
        marginBottom: 0
      }}
    >
      <ToastContainer position="bottom-right" hideProgressBar />

      <div
        className="footer-middle main-container"
        dir={dir}
        style={{
          textAlign: isMobile
            ? 'center'
            : dir === 'rtl'
              ? 'right'
              : 'left'
        }}
      >
        <div className="container-fluid">
          <div className="row">

            {/* CONTACT INFORMATION */}
            <div className="col-lg-3 col-sm-6">
              <div className="widget">
                <h4 className="widget-title">{t('contact_info')}</h4>

                <ul className="contact-info">
                  <li>
                    <span className="contact-info-label">
                      Ghayar E-Commerce
                    </span>
                    {t('short_about_us_text')}
                  </li>

                  <div className="row mb-0">
                    <li className="col-md-6">
                      <span className="contact-info-label">
                        {t('phone')}
                      </span>

                      <NavLink to="tel:+971800442522">
                        +971800442522
                      </NavLink>
                    </li>

                    <li className="col-md-6">
                      <span className="contact-info-label">
                        {t('email')}
                      </span>

                      <NavLink to="mailto:business@ghayar.com">
                        <span className="__cf_email__">
                          business@ghayar.com
                        </span>
                      </NavLink>
                    </li>
                  </div>

                  <div className="row">
                    <li className="col-md-12">
                      <NavLink to="/Contact">
                        <span className="contact-info-label">
                          {t('our_location')}
                        </span>
                      </NavLink>

                      <p>
                        Ajman, AL Rawda 1, Algeria St, Al Meera Building,
                        M002, Warehouse No. 3 - Umm Dera - New Industrial
                        Area - Emirate of Umm Al Quwain
                      </p>
                    </li>

                    <li className="col-md-6">
                      <span className="contact-info-label">
                        {t('working_hours')}
                      </span>
                      {'8:30 AM - 6:00 PM'}
                    </li>
                  </div>
                </ul>

                {/* SOCIAL ICONS */}
                <div
                  className="social-icons"
                  style={
                    isMobile
                      ? {
                        display: 'flex',
                        justifyContent: 'center'
                      }
                      : {}
                  }
                >
                  <NavLink
                    to="https://www.facebook.com/ghayar.ae"
                    className="social-icon social-youtube icon-youtube"
                    target="_blank"
                    rel="noreferrer"
                    title="Facebook"
                  >
                    <FacebookIcon />
                  </NavLink>

                  <NavLink
                    to="https://www.youtube.com/@ghayarautospareparts8352"
                    className="social-icon social-youtube icon-youtube"
                    target="_blank"
                    rel="noreferrer"
                    title="YouTube"
                  >
                    <YouTubeIcon />
                  </NavLink>

                  <NavLink
                    to="https://www.instagram.com/ghayar.ae"
                    className="social-icon social-youtube icon-youtube"
                    target="_blank"
                    rel="noreferrer"
                    title="Instagram"
                  >
                    <InstagramIcon />
                  </NavLink>

                  <NavLink
                    to="https://bit.ly/2xPA8kY"
                    className="social-icon social-youtube icon-youtube"
                    target="_blank"
                    rel="noreferrer"
                    title="X"
                  >
                    <XIcon />
                  </NavLink>
                </div>
              </div>
            </div>

            {/* CUSTOMER SERVICE */}
            <div className="col-lg-3 col-sm-6">
              <div className="widget">
                <h4 className="widget-title">
                  {t('customer_service')}
                </h4>

                <ul className="links">
                  <li>
                    <NavLink onClick={scrollToTop} to="/Faqs">
                      {t('help_and_faqs')}
                    </NavLink>
                  </li>

                  <li>
                    <NavLink onClick={scrollToTop} to="/Privacy-Policy">
                      {t('privacy')}
                    </NavLink>
                  </li>

                  <li>
                    <NavLink onClick={scrollToTop} to="/Delivery">
                      {t('delivery_shipment')}
                    </NavLink>
                  </li>

                  <li>
                    <NavLink onClick={scrollToTop} to="/Cancelation">
                      {t('cancelation_return')}
                    </NavLink>
                  </li>

                  <li>
                    <NavLink onClick={scrollToTop} to="/Warranty-Coverage">
                      {t('warranty_coverage')}
                    </NavLink>
                  </li>

                  {currency.toLowerCase() !== 'usd' && (
                    <li>
                      <NavLink onClick={scrollToTop} to="/RewardsPolicy">
                        {t('Rewards Policy')}
                      </NavLink>
                    </li>
                  )}
                </ul>
              </div>
            </div>

            {/* FOR USERS */}
            <div className="col-lg-2 col-sm-6">
              <div className="widget">
                <h4 className="widget-title">
                  {t('for_users')}
                </h4>

                <ul>
                  <li>
                    <NavLink onClick={scrollToTop} to="/Signup">
                      {t('login')}
                    </NavLink>
                  </li>

                  <li>
                    <NavLink onClick={scrollToTop} to="/Signup">
                      {t('create_account')}
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      onClick={scrollToTop}
                      to={
                        localStorage.getItem('business_id')
                          ? '/MyAccount'
                          : '/Signup'
                      }
                    >
                      {t('my_account')}
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      onClick={scrollToTop}
                      to={
                        localStorage.getItem('business_id')
                          ? '/MyAccount/Orders'
                          : '/Signup'
                      }
                    >
                      {t('my_orders')}
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      onClick={scrollToTop}
                      to={
                        localStorage.getItem('business_id')
                          ? '/MyAccount/AccountDetails'
                          : '/Signup'
                      }
                    >
                      {t('profile')}
                    </NavLink>
                  </li>
                </ul>
              </div>
            </div>

            {/* ABOUT US + BABY GIF */}
            <div className="col-lg-2 col-sm-6 about-us-column">
              <div className="widget">
                <h4 className="widget-title">
                  {t('about_us')}
                </h4>

                <ul>
                  <li>
                    <NavLink onClick={scrollToTop} to="/Aboutus">
                      {t('company_info')}
                    </NavLink>
                  </li>

                  <li>
                    <NavLink onClick={scrollToTop} to="/Easy-way-to-Shop">
                      {t('easy_way_to_shop')}
                    </NavLink>
                  </li>

                  <li>
                    <NavLink onClick={scrollToTop} to="/Safe-Shopping">
                      {t('safe_shopping')}
                    </NavLink>
                  </li>

                  <li>
                    <NavLink onClick={scrollToTop} to="/Suppliers">
                      {t('car_parts_online')}
                    </NavLink>
                  </li>

                  <li>
                    <NavLink onClick={scrollToTop} to="/Attractive-Prices">
                      {t('attractive_price')}
                    </NavLink>
                  </li>

                  <li>
                    <NavLink onClick={scrollToTop} to="/Brands">
                      {t('brands')}
                    </NavLink>
                  </li>

                  <li>
                    <NavLink onClick={scrollToTop} to="/Careers">
                      {t('careers')}
                    </NavLink>
                  </li>
                </ul>
              </div>

              {/* BABY GIF */}
              <img
                // src="/assets/images/footer_gif/baby.gif"
                src="/assets/images/resize/baby.gif"
                alt="Baby"
                className="footer-baby-gif"
              />
            </div>

          </div>
        </div>
      </div>

      {/* CAR AND TRUCK ANIMATION */}
      <div className="animation_way">
        <img
          src="/assets/images/resize/car.gif"
          alt="Car"
          className="moving_vehicle moving_car"
        />

        <img
          src="/assets/images/resize/truck.gif"
          alt="Truck"
          className="moving_vehicle moving_truck"
        />
      </div>

      {/* COPYRIGHT NOTICE */}
      <div className="main-container">

        <div className="container-fluid footer-copyright-notice">
          <div className="copyright-box">
            <div className="copyright-badge">
              <i className="fas fa-folder"></i>
              <span>Ghayar Inside</span>
            </div>

            <div className="copyright-text">
              <p>
                <strong>
                  The data displayed here, especially the entire database, may not be
                  copied.
                </strong>
                <br />
                Reproducing and distributing the data and the database without prior
                consent from <strong>Ghayar</strong> and/or engaging third parties in
                such activities is strictly prohibited. Any unauthorised use of content
                constitutes copyright infringement and will be subject to legal action.
              </p>
            </div>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="container-fluid">
          <div className="footer-bottom">
            <div className="container-fluid d-sm-flex align-items-center">
              <div className="footer-left">
                <span className="footer-copyright">
                  &copy; Ghayar LLC all rights reserved
                </span>
              </div>

              <img
                src={
                  Config.country === 'uae'
                    ? '/assets/icons/GhayarTruck.png'
                    : '/assets/icons/ksa_ghayar_truck.png'
                }
                alt="GhayarTruck"
                style={{
                  height: '30px',
                  marginLeft: '10px',
                  display: isMobile ? 'none' : '',
                  float: 'right',
                  position: 'absolute',
                  right: 30
                }}
              />
            </div>
          </div>
        </div>

      </div>

      {/* FOOTER CSS */}
      <style>
        {`
          /* ABOUT US BABY GIF */
          .about-us-column {
            position: relative;
          }

          .footer-baby-gif {
            position: absolute;
            width: 240px;
            max-width: none;
            height: auto;
            left: calc(90% + 10px);
            top: 20px;
            z-index: 2;
            pointer-events: none;
          }

          /* COPYRIGHT NOTICE */
          .footer-copyright-notice {
            border-top: 1px solid rgba(255,255,255,.15);
            margin-top: 0;
            padding: 20px 0;
          }

          .copyright-box {
            display: flex;
            align-items: flex-start;
            gap: 22px;
          }

          .copyright-badge {
            width: 200px;
            min-width: 200px;
            height: 58px;
            border: 1px solid rgba(255,255,255,.35);
            border-radius: 4px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            background: transparent;
            color: #fff;
            flex-shrink: 0;
          }

          .copyright-badge i {
            font-size: 22px;
            color: #fff;
          }

          .copyright-badge span {
            font-size: 22px;
            font-weight: 700;
            color: #fff;
            white-space: nowrap;
            line-height: 1;
          }

          .copyright-text {
            flex: 1;
            max-width: 100%;
          }

          .copyright-text p {
            margin: 0;
            color: #d8d8d8;
            font-size: 15px;
            line-height: 1.55;
            font-weight: 400;
            text-align: left;
          }

          .copyright-text strong {
            color: #fff;
            font-size: 16px;
            font-weight: 700;
          }

          /* CAR AND TRUCK ANIMATION */
          .animation_way {
            position: relative;
            width: 100%;
            height: 120px;
            overflow: hidden;
          }

          .moving_vehicle {
            position: absolute;
            left: 0;
            width: auto;
            height: 105px;
            object-fit: contain;
            animation: moveVehicle 20s linear infinite;
          }

          .moving_car {
            bottom: -23px;
            animation-delay: 0s;
          }

          .moving_truck {
            bottom: -37px;
            height: 150px;
            animation-delay: 10s;
          }

          @keyframes moveVehicle {
            0% {
              left: -150px;
              transform: translateX(0);
            }

            100% {
              left: 100%;
              transform: translateX(100%);
            }
          }

          /* TABLET */
          @media (max-width: 991px) {
            .copyright-box {
              gap: 16px;
            }

            .copyright-badge {
              width: 180px;
              min-width: 180px;
              height: 54px;
            }

            .copyright-badge span {
              font-size: 20px;
            }

            .copyright-text p {
              font-size: 14px;
            }

            .copyright-text strong {
              font-size: 15px;
            }

            .footer-baby-gif {
              width: 150px;
              left: auto;
              right: 0;
              top: 100%;
            }
          }

          /* MOBILE */
          @media (max-width: 768px) {
            .footer-baby-gif {
              position: relative;
              display: block;
              width: 180px;
              max-width: 100%;
              left: auto;
              right: auto;
              top: auto;
              margin: 15px auto 0;
            }

            .footer-copyright-notice {
              padding: 18px 10px;
            }

            .copyright-box {
              flex-direction: column;
              align-items: center;
              gap: 15px;
            }

            .copyright-badge {
              width: 230px;
              min-width: 230px;
              height: 56px;
            }

            .copyright-badge span {
              font-size: 21px;
            }

            .copyright-text {
              max-width: 100%;
            }

            .copyright-text p {
              text-align: center;
              font-size: 13px;
              line-height: 1.7;
            }

            .copyright-text strong {
              font-size: 14px;
            }
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;
