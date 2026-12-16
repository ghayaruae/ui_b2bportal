import Autocomplete from "react-google-autocomplete";
import React, { useState, useEffect, useContext, useRef } from "react";
import { ConfigContext } from "../../Context/ConfigContext";
import axios from "axios";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { useTranslation } from "react-i18next";
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import { AddressCard } from "../../Components/Cards/MyAccountComponents";
import { OverlayLoader } from "../../Components/Shimmers";
import { axiosGet, axiosPost } from "../../Apis/axiosMethods";

const ManageAddress = () => {
  const { apiURL, business_id } = useContext(ConfigContext);
  const [customersAddresses, setCustomersAddresses] = useState([]);
  const [countries, setCountries] = useState([]);
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [business_country_code, setBusinessCountryCode] = useState("");


  useEffect(() => {
    GetAddresses();
    GetCountries();
    GetAlphaCountries();
  }, []);

  const location = useLocation();

  const saveScrollPosition = () => {
    sessionStorage.setItem("address_page_scroll", window.scrollY.toString());
  };

  const hasRestoredScroll = useRef(false);

  useEffect(() => {
    if (loading || hasRestoredScroll.current) return;

    const savedPosition = sessionStorage.getItem("address_page_scroll");

    if (savedPosition === null) return;

    const targetPosition = Number(savedPosition);

    let attempts = 0;

    const restoreScroll = () => {
      window.scrollTo(0, targetPosition);

      attempts++;

      const reachedPosition = Math.abs(window.scrollY - targetPosition) <= 2;
      const reachedPageHeight =
        document.documentElement.scrollHeight >= targetPosition + window.innerHeight;

      if (reachedPosition || reachedPageHeight || attempts >= 20) {
        hasRestoredScroll.current = true;
        sessionStorage.removeItem("address_page_scroll");
        return;
      }

      requestAnimationFrame(restoreScroll);
    };

    requestAnimationFrame(restoreScroll);
  }, [loading]);


  const GetCountries = async () => {
    try {
      const response = await axios.get(`${apiURL}/Home/GetCountries`);
      const data = response.data;
      if (data) {
        setCountries(data.data);
      } else {
        console.log("No Countries Found", response.data.message);
      }
    } catch (err) {
      console.log("Something Went Wrong", err);
    }
  };

  const GetAlphaCountries = async () => {
    try {
      const response = await axiosGet(`/Users/GetBusinessCitiesInfo`, { business_id });

      if (response?.data?.success) {
        setBusinessCountryCode(response?.data?.data?.country_alpha1_code)
      } else {
        console.log("No Countries Found", response.data.message);
      }

    } catch (err) {
      console.log("Something Went Wrong", err);
    }
  };

  const search = useLocation().search;
  const backUrl = new URLSearchParams(search).get('backUrl');

  const GetAddresses = async () => {
    try {
      setLoading(true);
      const business_id = localStorage.getItem("business_id");

      const response = await axiosGet(`/Users/GetAddresses?business_id=${business_id}`);

      const data = response.data;

      if (data.success) {
        setCustomersAddresses(data.data);
      } else {
        console.log("Error While Fetching Customer Addresses", data.message);
      }
    } catch (error) {
      console.log("Oops Something Went Wrong", error);
    } finally {
      setLoading(false);
    }
  };

  const dir = localStorage.getItem('dir');
  const [formEnable, setFormEnable] = useState(-1);
  const handleNavigationState = async (address_id) => {

    setFormEnable(address_id);

  }

  return formEnable >= 0 ? <AddEditAddress recall={GetAddresses} handleNavigationState={handleNavigationState} countries={countries} address_id={formEnable} business_country_code={business_country_code} /> : (
    <>
      {
        loading ?
          <div style={{ height: "70vh" }}>
            <OverlayLoader />
          </div>
          :
          <main dir={dir} style={{ textAlign: dir === 'rtl' ? 'right' : '' }}>

            <div className="container-fluid account-container custom-account-container">
              <div className="row justify-content-center">

                <div className={`col-12 col-lg-10 order-lg-last order-1 tab-content ${dir === 'rtl' ? 'text-right' : ''}`}>
                  <div className="tab-pane fade show active" id="address" role="tabpanel">
                    <div className="addresses-content">
                      <div className="address">
                        <div className="card">
                          <div className="card-body">
                            <p className="card-text">
                              {t("manage_address_line")}
                            </p>
                            <button
                              onClick={() => handleNavigationState(0)}
                              className="btn btn-default link-to-tab"
                              style={{ textDecoration: "none", background: '#cc000b', color: "white" }}
                            >
                              <i className="sicon-plus align-middle mr-3"></i> {t("add_new_address")}
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="address">
                        <div className="card">
                          <div className="card-header">
                            <i className="sicon-location-pin align-middle mr-3" /> {t("other_address")}
                          </div>
                          <div className="card-body" style={{ textAlign: 'left' }}>
                            <div className="container-fluid">
                              <div className="row">
                                {customersAddresses.map((item) => (
                                  <div className="col-12 col-sm-6 col-md-4 mb-3" key={`address-key-${item.address_id}`}>
                                    <AddressCard handleNavigation={handleNavigationState} backUrl={'payment'} editUrl={'address'} onDataChanged={GetAddresses} item={item} />
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                          {
                            location.pathname !== '/MyAccount/ManageAddress' &&
                            <div className="card-footer">
                              <center>
                                <button
                                  onClick={() => {
                                    window.location = '/basket/payment'
                                    saveScrollPosition();
                                  }}
                                  className="btn btn-primary btn-lg"
                                  style={{ width: '100%', maxWidth: '300px' }}
                                >{t('next')}</button></center>
                            </div>
                          }
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
      }
    </>
  );
};

const AddEditAddress = ({ address_id, countries, handleNavigationState, recall, business_country_code }) => {

  const { token, apiB2BURL } = useContext(ConfigContext);
  const { t } = useTranslation();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [country, setCountry] = useState("");
  const [completeAddress, setCompleteAddress] = useState("");
  const [apartment, setApartment] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [mobileNumber1, setMobileNumber1] = useState("");
  const [mobileNumber2, setMobileNumber2] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [selected, setSelected] = useState(false);
  const [countryCode, setCountryCode] = useState("");
  const [CountryAlphaCode, setCountryAlphaCode] = useState("");
  const [countryId, setCountryId] = useState(0);
  const [addressLat, setAddressLat] = useState("");
  const [addressLng, setAddressLng] = useState("");
  const [addressId, setAddressId] = useState("");




  const dir = localStorage.getItem('dir');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (address_id && address_id !== 0) {
      GetAddressInfo();
    } else {
      resetFields();
    }
  }, [address_id])

  const mapContainerStyle = {
    width: '100%',
    height: '400px',
    marginBottom: '20px'
  };
  const [mapCenter, setMapCenter] = useState({
    lat: 25.2048,
    lng: 55.2708
  });

  const handlePlaceSelected = (place) => {
    if (place.geometry) {
      const lat = place.geometry.location.lat();
      const lng = place.geometry.location.lng();
      setAddressLat(lat);
      setAddressLng(lng);
      setCompleteAddress(place.formatted_address);
      geodeco(lat, lng);
    }

  };

  const handleMapClick = (event) => {
    const lat = event.latLng.lat();
    const lng = event.latLng.lng();
    // Check if google is available
    if (!window.google || !window.google.maps) {
      console.error("Google Maps API not loaded");
      return;
    }

    geodeco(lat, lng);

  };

  const geodeco = (lat, lng) => {
    setAddressLat(lat);
    setAddressLng(lng);
    setMapCenter({ lat, lng });
    setPincode('');
    setCity('');
    setState('');
    setCountry('');
    setCountryId('');
    setCountryCode('');
    setCountryAlphaCode('');

    try {
      const geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ location: { lat, lng } }, (results, status) => {
        if (status === "OK" && results && results[0]) {
          setCompleteAddress(results[0].formatted_address);

          // Initialize variables to store extracted data
          let extractedCity = '';
          let extractedState = '';
          let extractedCountry = '';
          let extractedPincode = '';
          let extractedCountryCode = '';
          let extractedCountryId = '';
          let extractedAlphaCode = '';

          // Loop through all results and components
          for (let i = 0; i < results.length; i++) {
            const addressComponents = results[i].address_components;
            if (!addressComponents) continue;

            for (let j = 0; j < addressComponents.length; j++) {
              const component = addressComponents[j];
              const types = component.types || [];

              if (types.includes('country')) {
                extractedCountry = component.long_name || '';
                extractedAlphaCode = component.short_name || '';

                // Try to find in countries list if available
                if (countries && countries.length > 0) {
                  const selectedCountry = countries.find(
                    c => c.country_alpha1_code?.toLowerCase() === component.short_name?.toLowerCase()
                  );
                  if (selectedCountry) {
                    extractedCountry = selectedCountry.country || component.long_name;
                    extractedCountryId = selectedCountry.country_id || '';
                    extractedCountryCode = selectedCountry.phone_code || '';
                  }
                }
              }

              if (types.includes('postal_code')) {
                extractedPincode = component.long_name || '';
              }

              if (types.includes('locality') || types.includes('sublocality')) {
                extractedCity = component.long_name || '';
              }

              if (types.includes('administrative_area_level_1')) {
                extractedState = component.long_name || '';
              }
            }
          }

          // If no pincode found and country is UAE, set pincode to '0'
          if (!extractedPincode && extractedCountryId === '1') {
            extractedPincode = '0';
          }

          // If no city found, try to get from administrative area
          if (!extractedCity && extractedState) {
            extractedCity = extractedState;
          }

          // Set all states at once
          setCity(extractedCity || "Dubai");
          setState(extractedState || '');
          setCountry(extractedCountry || '');
          setPincode(extractedPincode || '0');
          setCountryCode(extractedCountryCode || '971');
          setCountryId(extractedCountryId || '1');
          setCountryAlphaCode(extractedAlphaCode || 'AE');

        } else {
          console.warn("Geocoder failed:", status);
        }
      });
    } catch (err) {
      console.error("Geocode error:", err);
    }
  }

  const searchBoxStyle = {
    position: 'absolute',
    top: '10px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '80%',
    maxWidth: '400px',
    zIndex: 1
  };

  const GetAddressInfo = async () => {
    try {
      const business_id = localStorage.getItem("business_id");
      const business_user_id = localStorage.getItem("business_user_id");

      const headers = {
        token: token,
        businessid: String(business_id),
        businessuserid: String(business_user_id),
        Accept: "application/json",
        "Content-Type": "application/json"
      };

      const response = await axiosGet(`/Users/GetAddresses?business_id=${business_id}&address_id=${address_id}`);

      const data = response.data;

      if (data.success) {
        var row = data.data[0];

        setFirstName(row.first_name || "");
        setLastName(row.last_name || "");
        setCompanyName(row.company_name || "");
        setCountry(row.country || "");
        setCompleteAddress(row.business_full_address || row.complete_address || "");
        setApartment(row.apartment || "");
        setCity(row.business_city || row.city || "");
        setState(row.state || "");
        setPincode(row.pincode || "0");
        setMobileNumber1(row.mobile_number_1 || "");
        setMobileNumber2(row.mobile_number_2 || "");
        setContactEmail(row.contact_email || "");
        setSelected(row.default_address === 1 || row.selected === 1);
        setCountryCode(row.country_code || "971");
        setCountryId(row.country_id || 1);
        setCountryAlphaCode(row.country_alpha1_code || "AE");
        setAddressId(row.business_address_id || row.address_id || "");

        // Handle different business_latlng formats
        let lat = 25.2048;
        let lng = 55.2708;

        if (row.business_latlng) {
          try {
            // Try to parse as JSON first
            if (row.business_latlng.includes('{')) {
              const parsed = JSON.parse(row.business_latlng);
              lat = parseFloat(parsed.lat) || 25.2048;
              lng = parseFloat(parsed.lng) || 55.2708;
            } else {
              // Try comma separated format
              const parts = row.business_latlng.split(',');
              if (parts.length === 2) {
                lat = parseFloat(parts[0].trim()) || 25.2048;
                lng = parseFloat(parts[1].trim()) || 55.2708;
              }
            }
          } catch (e) {
            console.log("Error parsing business_latlng:", e);
            // If all fails, use default
            lat = 25.2048;
            lng = 55.2708;
          }
        }

        setAddressLat(lat);
        setAddressLng(lng);
        setMapCenter({ lat, lng });
      } else {
        console.log("Error While Fetching Customer Addresses", data.message);
      }
    } catch (error) {
      console.log("Oops Something Went Wrong", error);
    }
  };

  const AddUpdateCustomerAddress = async (e) => {
    setSaving(true);

    // Remove any existing error highlights
    document.querySelectorAll('.form-control.error').forEach(el => {
      el.classList.remove('error');
    });

    // Validation for required fields
    const requiredFields = [
      { field: firstName, name: 'firstName', message: t('enter_first_name') },
      { field: lastName, name: 'lastName', message: t('enter_last_name') },
      { field: completeAddress, name: 'completeAddress', message: t('select_address_on_map') },
      { field: city, name: 'city', message: t('enter_city') },
      { field: state, name: 'state', message: t('enter_state') },
      { field: mobileNumber1, name: 'mobileNumber1', message: t('enter_phone_number') },
      { field: contactEmail, name: 'contactEmail', message: t('enter_email') }
    ];

    for (const { field, name, message } of requiredFields) {
      if (!field || field.trim() === '') {
        const inputElement = document.querySelector(`[name="${name}"]`);
        if (inputElement) {
          // Add error class
          inputElement.classList.add('error');

          // Scroll to the element
          inputElement.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
          });

          // Focus on the element
          inputElement.focus();
        }

        Swal.fire({
          title: t('error'),
          text: message,
          icon: "error",
          confirmButtonText: "Okay",
        });
        setSaving(false);
        return false;
      }
    }

    // Validate pincode for non-UAE countries only
    // UAE (country_id = 1) doesn't require pincode
    if ((!pincode || pincode === 0 || pincode === null || pincode === '') && countryId !== 1) {
      Swal.fire({
        title: t('error'),
        text: t('invalid_address'),
        icon: "error",
        confirmButtonText: "Okay",
      });
      setSaving(false);
      return false;
    }

    try {
      const business_id = localStorage.getItem("business_id");
      const business_user_id = localStorage.getItem("business_user_id");
      const headers = {
        token: token,
        businessid: String(business_id),
        businessuserid: String(business_user_id),
        Accept: "application/json",
        "Content-Type": "application/json"
      };

      // Prepare address data
      const addressData = {
        business_id: localStorage.getItem("business_id"),
        first_name: firstName,
        last_name: lastName,
        company_name: companyName,
        country: country,
        complete_address: completeAddress,
        apartment: apartment,
        city: city,
        state: state,
        pincode: pincode || '0',
        mobile_number_1: mobileNumber1,
        mobile_number_2: mobileNumber2,
        contact_email: contactEmail,
        selected: selected ? 1 : 0,
        country_code: countryCode || '971',
        country_id: countryId || 1,
        address_lat: addressLat,
        address_lng: addressLng,
      };

      // Check if it's update or add
      const isUpdate = address_id && address_id !== 0;

      if (isUpdate) {
        // UPDATE: Add address_id for update
        addressData.address_id = address_id;
        console.log("🔄 Updating address with ID:", address_id);
      } else {
        // ADD: New address
        console.log("➕ Adding new address");
      }

      const response = await axiosPost(`/Users/AddAddress`, addressData);

      if (response.data.success) {
        Swal.fire({
          title: "Successfully",
          text: response.data.message,
          icon: "success",
          confirmButtonText: "Okay",
        }).then((result) => {
          if (result.isConfirmed) {
            // Refresh address list
            recall();
            // Navigate back to address list
            handleNavigationState(-1);
          }
        });

        // Reset form only for new address
        if (!isUpdate) {
          resetFields();
        }
      } else {
        Swal.fire({
          title: "Error",
          text: response.data.message,
          icon: "error",
          confirmButtonText: "Okay",
        });
      }
      setSaving(false);
    } catch (error) {
      console.error("Error in AddUpdateCustomerAddress:", error);
      Swal.fire({
        title: "Error",
        text: "Something went wrong. Please try again.",
        icon: "error",
        confirmButtonText: "Okay",
      });
      setSaving(false);
    }
  };

  const resetFields = () => {
    setFirstName("");
    setLastName("");
    setCompanyName("");
    setCountry("");
    setCompleteAddress("");
    setApartment("");
    setCity("");
    setState("");
    setPincode("0");
    setMobileNumber1("");
    setMobileNumber2("");
    setContactEmail("");
    setSelected(false);
    setCountryCode("971");
    setCountryId(1);
    setAddressLat("");
    setAddressLng("");
    setAddressId("");
    setMapCenter({ lat: 25.2048, lng: 55.2708 });
  };

  return (
    <div className="main-container">

      <div className="container-fluid">

        <div className="card mt-3">
          <div className="card-header" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
            <button className="btn btn-link" onClick={() => handleNavigationState(-1)}>
              <i className={`fas ${dir === 'rtl' ? 'fa-arrow-right' : 'fa-arrow-left'}`}></i> {" "} {t('back_to_address')}
            </button>
            <span style={{ marginLeft: '20px', fontWeight: 'bold' }}>
              {address_id && address_id !== 0 ? t('edit_address') : t('add_new_address')}
            </span>
          </div>
          <div className="card-body" style={{ textAlign: 'left' }}>
            <div className="container-fluid">
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <label>
                      {t("first_name")} <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                      name="firstName"
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label>
                      {t("last_name")} <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                      name="lastName"
                    />
                  </div>
                </div>

              </div>
              <div dir={dir}>
                <div className="d-flex align-items-center p-3 p-md-5 mb-3"
                  style={{
                    background: '#f8f9fa',
                    border: '1px dashed #dee2e6',
                    borderRadius: '8px'
                  }}>
                  <div className={dir === "rtl" ? "ml-3 ml-md-5" : "mr-3 mr-md-5"}>
                    <i className="fas fa-map-marker-alt"
                      style={{
                        fontSize: '34px',
                        color: '#cc000b'
                      }}></i>
                  </div>
                  <div className={dir === "rtl" ? "ml-2" : "mr-2"} style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                    <h6 className="mb-1" style={{ fontWeight: 'bold', lineHeight: 0 }}>
                      {t("pin_your_location")}
                    </h6>
                    <p className="mb-0" style={{ color: '#6c757d' }}>
                      {t("drop_pin_or_search_address")}
                    </p>
                  </div>
                </div>

                <LoadScript
                  googleMapsApiKey="AIzaSyCnDyGNIfJgUAA3evE-n805f1u16Doq6Qs"
                  libraries={['places', 'geocoder']}
                >
                  <GoogleMap
                    mapContainerStyle={mapContainerStyle}
                    center={mapCenter}
                    zoom={15}
                    onClick={handleMapClick}
                    region={business_country_code}
                  >
                    <div style={searchBoxStyle}>
                      <Autocomplete
                        className="form-control"
                        onPlaceSelected={handlePlaceSelected}
                        placeholder={t("search_location")}
                        options={{
                          types: ['geocode', 'establishment'],
                          componentRestrictions: { country: business_country_code }
                        }}
                        style={{ width: '100%', height: '40px', paddingLeft: '16px' }}
                      />
                    </div>
                    <Marker position={mapCenter} />
                    <i
                      className="fas fa-crosshairs"
                      style={{
                        position: "absolute",
                        top: "150px",
                        right: "10px",
                        fontSize: "24px",
                        color: "#333",
                        cursor: "pointer",
                        zIndex: 1000,
                        padding: "8px",
                        backgroundColor: "white",
                        borderRadius: "4px",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                      }}
                      onClick={() => {
                        if (navigator.geolocation) {
                          navigator.geolocation.getCurrentPosition(
                            (position) => {
                              const currentLocation = {
                                lat: position.coords.latitude,
                                lng: position.coords.longitude
                              };
                              setMapCenter(currentLocation);

                              const geocoder = new window.google.maps.Geocoder();
                              geocoder.geocode({ location: currentLocation }, (results, status) => {
                                if (status === "OK" && results[0]) {
                                  setCompleteAddress(results[0].formatted_address);
                                  handlePlaceSelected(results[0]);
                                }
                              });
                            },
                            (error) => {
                              console.log("Error getting location:", error);
                            }
                          );
                        }
                      }}
                    />
                  </GoogleMap>
                </LoadScript>
              </div>

            </div>
            <div>
              <div className="selected-address-container p-3 p-md-4 mt-4"
                style={{
                  background: '#fff',
                  borderRadius: '10px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                  border: '1px solid #eee'
                }}>
                {completeAddress ? (
                  <>
                    <div className="d-flex align-items-center mb-3">
                      <div className="location-dot"
                        style={{
                          width: '12px',
                          height: '12px',
                          background: '#cc000b',
                          borderRadius: '50%',
                          marginRight: '10px'
                        }} />
                      <h6 className="mb-0" style={{ fontWeight: '600' }}>
                        {t("selected_location")}
                      </h6>
                    </div>

                    <div className="address-details"
                      style={{
                        paddingLeft: '22px',
                        borderLeft: '1px dashed #cc000b',
                        marginLeft: '5px'
                      }}>
                      <p className="mb-2" style={{ fontSize: '15px', color: '#333' }}>
                        {completeAddress}
                      </p>
                      <div className="d-flex flex-wrap">
                        {pincode && pincode !== '0' && (
                          <span className="address-tag mr-2 mb-2"
                            style={{
                              background: '#f8f9fa',
                              padding: '4px 12px',
                              borderRadius: '20px',
                              fontSize: '13px',
                              color: '#666'
                            }}>
                            <i className="fas fa-map-pin mr-1" style={{ color: '#cc000b' }}></i>
                            {pincode}
                          </span>
                        )}
                        {city && (
                          <span className="address-tag mr-2 mb-2"
                            style={{
                              background: '#f8f9fa',
                              padding: '4px 12px',
                              borderRadius: '20px',
                              fontSize: '13px',
                              color: '#666'
                            }}>
                            <i className="fas fa-city mr-1" style={{ color: '#cc000b' }}></i>
                            {city}
                          </span>
                        )}
                        {country ? (
                          <span className="address-tag mb-2"
                            style={{
                              background: '#f8f9fa',
                              padding: '4px 12px',
                              borderRadius: '20px',
                              fontSize: '13px',
                              color: '#666'
                            }}>
                            <i className="fas fa-globe mr-1" style={{ color: '#cc000b' }}></i>
                            {country}
                          </span>
                        ) : (
                          <span className="address-tag mb-2"
                            style={{
                              background: '#f8f9fa',
                              padding: '4px 12px',
                              borderRadius: '20px',
                              fontSize: '13px',
                              color: '#666'
                            }}>
                            <i className="fas fa-globe mr-1" style={{ color: '#cc000b' }}></i>
                            {t("not_applicable")}
                          </span>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center text-muted p-3">
                    <i className="fas fa-map-marker-alt mb-2" style={{ fontSize: '24px', color: '#cc000b' }}></i>
                    <p className="mb-0">{t("no_address_selected")}</p>
                  </div>
                )}
              </div>
            </div>
            <div className="row p-3 mt-3">
              <div className="col-md-6">
                <div className="form-group mb-3">
                  <label>
                    {t("phone")} <span className="required">*</span>
                  </label>
                  <div className="input-group">
                    <div className="input-group-prepend">
                      <span className="input-group-text pl-4 pr-4" style={{ background: '#f8f9fa', borderRight: 'none' }}>
                        +{countryCode}
                      </span>
                    </div>
                    <input
                      type="number"
                      className="form-control"
                      value={mobileNumber1}
                      onChange={(e) => setMobileNumber1(e.target.value)}
                      required
                      style={{ borderLeft: 'none' }}
                      name="mobileNumber1"
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group mb-3">
                  <label>
                    {t("email")} <span className="required">*</span>
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    required
                    name="contactEmail"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="card-footer">
            <center>
              <button
                onClick={() => AddUpdateCustomerAddress()}
                className="btn btn-primary btn-lg"
                style={{ width: '300px' }}
                disabled={saving}
              >
                {saving ? t('saving') : (address_id && address_id !== 0 ? t('update') : t('save'))}
              </button>
            </center>
          </div>
        </div>

      </div>

    </div>
  )

};

export default ManageAddress;