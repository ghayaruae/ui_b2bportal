import React, { Component } from 'react';

import withRouter from "../../Routes/withRouter";
import { ConfigContext } from '../../Context/ConfigContext';
import { NavLink } from 'react-router-dom';
import WithNavigate from '../SelectCars/SelectCarsWeb';
import { DeleteCar, GetCars, SelectCar } from '../Cars';
import { withTranslation } from 'react-i18next';
class SearchBarWithCar extends Component {

  static contextType = ConfigContext;
  constructor(props) {
    super(props);
    this.state = {
      isDivVisible: false,
      selectedCar: null,
      caritems: GetCars(),

    };
  }
  handleToggleVisibility = () => {
    this.setState((prevState) => ({ isDivVisible: !prevState.isDivVisible }));

  };
  handleDeleteCar = (car_id) => {
    const isCarDeleted = DeleteCar(car_id);

    if (isCarDeleted) {
      const updatedCarList = GetCars();
      this.setState({ caritems: updatedCarList });

      const willBeEmpty = updatedCarList.length === 0;
      if (willBeEmpty) {
        this.context.ChangeCarStatus(false);
        this.context.UpdateCarList([]);
      }
    }
    const { ChangeCarStatus, UpdateCarList } = this.context;

    if (GetCars().length === 0) {
      ChangeCarStatus(false);
      UpdateCarList([]);
    }

    UpdateCarList(GetCars());
    window.location.reload();
  };

  componentDidMount() {

    const storedCars = localStorage.getItem("cars");
    if (storedCars) {
      const { UpdateCarList } = this.context;
      const cars = JSON.parse(storedCars);

      const selectedCar = cars.find((car) => car.selected === 1);
      if (selectedCar) {
        this.setState({ selectedCar });
        UpdateCarList(GetCars());
      } else {
        this.context.ChangeCarStatus(false);
        this.context.UpdateCarList([]);
      }
    } else {
      this.context.ChangeCarStatus(false);
      this.context.UpdateCarList([]);
    }
  }


  handleButtonClick = () => {
    this.setState((prevState) => ({ isDivVisible: !prevState.isDivVisible }));
  };

  OpenCarSearch = () => {
    this.setState((prevState) => ({ isDivVisible: !prevState.isDivVisible }));
    // toggleSelectCarWeb();
  };

  handleSelectCar = (car, car_id) => {
    if (this.props.params.car_id) {
      const { UpdateCarList } = this.context;
      SelectCar(car_id);
      this.setState((prevState) => ({ isDivVisible: !prevState.isDivVisible }));
      UpdateCarList(GetCars());
      this.props.navigate(`/Catalog/${car.car_id}/${car.car_brand.replace(/[&\/\\#, +()$~%.'":*?<>{}]/g, '_')}/${car.car_year}/${car.car_model.replace(/[&\/\\#, +()$~%.'":*?<>{}]/g, '_')}/${car.car_engine.replace(/[&\/\\#, +()$~%.'":*?<>{}]/g, '_')}`)
    } else {
      const { UpdateCarList } = this.context;
      SelectCar(car_id);
      this.setState((prevState) => ({ isDivVisible: !prevState.isDivVisible }));
      UpdateCarList(GetCars());
    }

  };


  ClearAllCars = async () => {
    localStorage.removeItem("cars");
    this.setState({ caritems: [] });

    this.context.ChangeCarStatus(false);
    this.context.UpdateCarList([]);

    this.setState((prevState) => ({ isDivVisible: !prevState.isDivVisible }));
  };



  render() {
    const { isDivVisible } = this.state;
    const { CarList } = this.context;
    const { t } = this.props;
    var selectedCar = CarList.find((car) => car.selected === 1)
    return (
      <>
        <div className="header-icon header-search header-search-inline header-search-category w-lg-max text-right mt-0">
          
          <form action="#" method="get">
        <div className="header-search-wrapper d-flex align-items-center">
          <button
            type="button"
            className="text-white btn btn-ellipse btn-lg w-50"
            style={{
              borderRadius: "5rem 0 0 5rem",
              width: "auto",
              padding: "10px",
              background: "#cc000b",
            }}
            onClick={this.handleButtonClick}
          >
            <div style={{ fontSize: "14px" ,display:"flex",justifyContent:"space-around" }}>
              <svg
                viewBox="0 0 32 32"
                className="sc-1k8rycc-0 huZjNT mt-0 mr-1"
                style={{
                  border: "2px solid white",
                  borderRadius: "50px",
                  width: "25px",
                  height: "25px",
                }}
              >
                <path
                  d="M27.867 12.667h-1.733c-0.667-0.933-0.667-0.933-1.467-2.267-1.2-2-3.2-2.4-3.2-2.4l-5.333-0.133-5.467 0.133c0 0-2 0.533-3.333 2.533-0.933 1.333-0.667 0.8-1.467 2.133h-1.733c-0.533 0-0.933 0.4-0.933 0.933 0 0 0 0 0 0v0.133c0 0.533 0.4 0.933 0.933 0.933h1.067l-0.533 1.6c0 0-0.267 0.533-0.267 1.867v5.867c0 0.667 0.533 1.333 1.333 1.333h2.133c0.667 0 1.333-0.533 1.333-1.333v-0.8h13.867v0.8c0 0.667 0.533 1.333 1.333 1.333h2.133c0.667 0 1.333-0.533 1.333-1.333v-6c0-1.333-0.267-1.867-0.267-1.867l-0.667-1.467h1.067c0.533 0 0.933-0.4 0.933-0.933v-0.133c-0.133-0.533-0.533-0.933-1.067-0.933zM9.067 19.467l-2.8-0.133c-0.4-0.133-0.667-0.4-0.8-0.8s-0.133-1.067 0-1.467c0.267-0.8 1.2-0.4 1.733-0.133 0.8 0.267 1.6 0.667 2.4 0.933 0.533 0.133 0.8 0.533 0.8 1.067-0.133 0.667-0.933 0.533-1.333 0.533zM16 14.533c-4.133 0-8.667-0.8-8.667-0.8l1.333-2.667c0.533-1.467 2.667-1.6 2.667-1.6l4.667-0.133h4.667c0 0 2 0.133 2.533 1.6l1.333 2.667c0.133 0.133-4.4 0.933-8.533 0.933v0zM26.533 18.533c-0.133 0.4-0.4 0.667-0.8 0.8l-2.8 0.133c-0.533 0-1.2 0-1.333-0.533s0.267-0.933 0.8-1.067c0.8-0.267 1.6-0.667 2.4-0.933 0.533-0.133 1.467-0.533 1.733 0.133 0.133 0.4 0.133 1.067 0 1.467z"
                  fill="white"
                />
              </svg>
              <div className="select-drop-btn">

              {selectedCar
                ? `${selectedCar.car_year} ${selectedCar.car_brand} ${selectedCar.car_model} `
                : t("browse_catalog")}{" "}

                </div>
              <i
                style={{ fontSize: "15px" }}
                className="sicon-arrow-down text-white"
              ></i>
            </div>
          </button>
          <input
            type="search"
            className="form-control w-100"
            name="q"
            id="q"
            placeholder={t("search")}
            required
            style={{ borderRadius: "0px", height: "45px"}}
          />

          {/* End .select-custom */}
          <button
            className="btn icon-magnifier p-0"
            title={t("search")}
            type={"submit"}
            style={{ height: "45px" }}
          />

          {isDivVisible && (
            <div
              className="container"
              style={{
                width: "500px",
                height: "auto",
                position: "absolute",
                top: "calc(100% + 5px)",
                left: "5%",
                zIndex: 1000,
                transition: "all 0.3s ease-in-out",
              }}
            >
              {/* Content of the toggle slider */}
              <div className="row">
                <div className="col-md-12">
                  <div className="card text-left">
                    <div className="card-header">{t("your_vehicle")}</div>
                    <div className="text-left" style={{ width: "550px" }}>
                      {CarList
                        .slice()
                        .sort((a, b) => (b.selected === 1 ? 1 : -1)) // Sort by selected value, placing selected=1 first
                        .map((car) => (
                          <div className="card p-4 mb-0" key={car.car_id}>
                            <div className="d-flex-inline align-items-center mt-1">
                            <label style={{ cursor:"pointer" }}>
                              <div className="form-check" onChange={() => this.handleSelectCar(car, car.car_id)}>
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  name="exampleRadios"
                                  id={`exampleRadios${car.car_id}`}
                                  value=""
                                  checked={car.selected === 1}
                                  
                                />
                              </div>
                              
                                <div className="float-left ml-5">
                                <h5 className="card-title show-select-car">
                                  <span className="mr-2">{car.car_year} {car.car_brand} {car.car_model} {car.car_engine}</span>
                                </h5>
                              </div>
                              </label>
                              <div className="mr-1 float-right">
                                <NavLink
                                   to={`/Catalog/${car.car_id}/${car.car_brand.replace(/[&\/\\#, +()$~%.'":*?<>{}]/g, '_')}/${car.car_year}/${car.car_model.replace(/[&\/\\#, +()$~%.'":*?<>{}]/g, '_')}/${car.car_engine.replace(/[&\/\\#, +()$~%.'":*?<>{}]/g, '_')}`}
                                   onClick={this.handleButtonClick}
                                  className="btn btn-sm"
                                  style={{
                                    fontSize: "10px",
                                    textDecoration: "none",
                                    backgroundColor: "transparent",
                                  }}
                                >
                                  <span className="mr-3">{t("browse_catalog")}</span>
                                </NavLink>
                                <i
                                  className="fas fa-trash-alt"
                                  onClick={() => this.handleDeleteCar(car.car_id)}
                                  style={{ fontSize: "15px" ,cursor:"pointer"}}
                                ></i>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>

                    <div className="card-footer d-flex">
                      <div className="p-2">
                        <button
                          className="btn text-primary"
                          onClick={this.OpenCarSearch}
                          data-toggle="modal" data-target=".Select-Car-Modal"
                        >
                          {" "}
                          + {t("add_vehicle")}
                        </button>
                      </div>

                      <div className="ml-auto p-2">
                        <i
                          className="fas fa-trash-alt text-primary"
                          style={{ fontSize: "15px", paddingRight: "5px" }}
                        ></i>
                        <button className="btn text-primary" onClick={() => this.ClearAllCars()}> 
                          {t("clear_all")}
                        </button>
                      </div>

                    </div>
                  </div>
                  {/* Add body and footer content here */}
                </div>
              </div>
            </div>
          )}
        </div>
        {/* End .header-search-wrapper */}
      </form>
        </div>

        <div className="modal fade Select-Car-Modal" style={{ background: 'rgb(0 0 0 / 80%)' }} role="dialog" aria-labelledby="myLargeModalLabel" aria-hidden="true">
          <div className="modal-dialog modal-xl" style={{ display: 'flex', justifyContent: 'center', height: '67vh', alignItems: 'center' }}>
            <div className="modal-content" style={{ background: 'transparent', boxShadow: 'none', border: 'none', minWidth: '160%', display: "block" }}>
              <button type="button" className="close" data-dismiss="modal" aria-label="Close" style={{ color: '#fff' }}>
                <span aria-hidden="true" style={{ fontSize: "40px" }}>×</span>
              </button>
              <WithNavigate />
            </div>
          </div>
        </div>
      </>
    )
  }
}

export default withRouter(withTranslation()(SearchBarWithCar));