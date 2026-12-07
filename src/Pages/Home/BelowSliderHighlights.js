import { Component } from "react";
import {NavLink} from 'react-router-dom';
class BelowSliderHighlights extends Component{
    render(){
        return (

            <div className="container">
              <div className="info-boxes-slider owl-carousel owl-theme mb-2" data-owl-options="{
              'dots': false,
              'loop': false,
              'responsive': {
                '576': {
                  'items': 2
                },
                '992': {
                  'items': 3
                }
              }
            }">
                <div className="info-box info-box-icon-left">
                  <i className="icon-shipping" />
                  <div className="info-box-content">
                    <h4>FREE SHIPPING &amp; RETURN</h4>
                    <p className="text-body">Free shipping on all orders over $99.</p>
                  </div>
                  {/* End .info-box-content */}
                </div>
                {/* End .info-box */}
                <div className="info-box info-box-icon-left">
                  <i className="icon-money" />
                  <div className="info-box-content">
                    <h4>MONEY BACK GUARANTEE</h4>
                    <p className="text-body">100% money back guarantee</p>
                  </div>
                  {/* End .info-box-content */}
                </div>
                {/* End .info-box */}
                <div className="info-box info-box-icon-left">
                  <i className="icon-support" />
                  <div className="info-box-content">
                    <h4>ONLINE SUPPORT 24/7</h4>
                    <p className="text-body">Lorem ipsum dolor sit amet.</p>
                  </div>
                  {/* End .info-box-content */}
                </div>
                {/* End .info-box */}
              </div>
              {/* End .info-boxes-slider */}
              <div className="banners-container mb-2">
                <div className="banners-slider owl-carousel owl-theme" data-owl-options="{
                'dots': false
              }">
                  <div className="banner banner1 banner-sm-vw d-flex align-items-center appear-animate" style={{backgroundColor: '#ccc'}} data-animation-name="fadeInLeftShorter" data-animation-delay={500}>
                    <figure className="w-100">
                      <img src={`{${process.env.PUBLIC_URL}assets/images/demoes/demo4/banners/banner-1.jpg`} alt="banner" width={380} height={175} />
                    </figure>
                    <div className="banner-layer">
                      <h3 className="m-b-2">Porto Watches</h3>
                      <h4 className="m-b-3 text-primary"><sup className="text-dark"><del>20%</del></sup>30%<sup>OFF</sup></h4>
                      <NavLink to={'Catalog'} className="btn btn-sm btn-dark">Shop Now</NavLink>
                    </div>
                  </div>
                  {/* End .banner */}
                  <div className="banner banner2 banner-sm-vw text-uppercase d-flex align-items-center appear-animate" data-animation-name="fadeInUpShorter" data-animation-delay={200}>
                    <figure className="w-100">
                      <img src={`{${process.env.PUBLIC_URL}assets/images/demoes/demo4/banners/banner-2.jpg`} style={{backgroundColor: '#ccc'}} alt="banner" width={380} height={175} />
                    </figure>
                    <div className="banner-layer text-center">
                      <div className="row align-items-lg-center">
                        <div className="col-lg-7 text-lg-right">
                          <h3>Deal Promos</h3>
                          <h4 className="pb-4 pb-lg-0 mb-0 text-body">Starting at $99</h4>
                        </div>
                        <div className="col-lg-5 text-lg-left px-0 px-xl-3">
                          <NavLink to={'Catalog'} className="btn btn-sm btn-dark">Shop Now</NavLink>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* End .banner */}
                  <div className="banner banner3 banner-sm-vw d-flex align-items-center appear-animate" style={{backgroundColor: '#ccc'}} data-animation-name="fadeInRightShorter" data-animation-delay={500}>
                    <figure className="w-100">
                      <img src={`{${process.env.PUBLIC_URL}assets/images/demoes/demo4/banners/banner-3.jpg`} alt="banner" width={380} height={175} />
                    </figure>
                    <div className="banner-layer text-right">
                      <h3 className="m-b-2">Handbags</h3>
                      <h4 className="m-b-2 text-secondary text-uppercase">Starting at $99</h4>
                      <NavLink to={'Catalog'} className="btn btn-sm btn-dark">Shop Now</NavLink>
                    </div>
                  </div>
                  {/* End .banner */}
                </div>
              </div>
            </div>
          );
    }
}
export default BelowSliderHighlights;