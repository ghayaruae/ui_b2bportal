import { Component } from "react"
import { NavLink } from "react-router-dom";

class TopNavBanner extends Component {
    render(){
        return (

            <div className="top-notice bg-primary text-white">
              <div className="container text-center">
                <h5 className="d-inline-block">Get Up to <b>40% OFF</b> New-Season Styles</h5>
                <NavLink to={'#'} className="category">MEN</NavLink>
                <NavLink to={'#'} className="category ml-2 mr-3">WOMEN</NavLink>
                <small>* Limited time only.</small>
                <button title="Close (Esc)" type="button" className="mfp-close">×</button>
              </div>
              {/* End .container */}
            </div>
          );
    } 
}

export default TopNavBanner;