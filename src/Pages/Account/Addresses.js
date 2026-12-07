import { useState, useEffect, useContext } from "react";
import { ConfigContext } from "../../Context/ConfigContext";
import axios from "axios";
import { NavLink, useLocation } from "react-router-dom";
import AccountSiderBar from "./AccountSideBar";
import { AddressCard } from "../../Components/Cards/MyAccountComponents";
import { useTranslation } from 'react-i18next';
import { axiosGet } from "../../Apis/axiosMethods";

const Addresses = () => {
    const { token, apiB2BURL } = useContext(ConfigContext);
    const [customersAddresses, setCustomersAddresses] = useState([]);
    const { t } = useTranslation();

    useEffect(() => {
        GetAddresses();
    }, []);

    const search = useLocation().search;
    const backUrl = new URLSearchParams(search).get('backUrl');

    const GetAddresses = async () => {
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

            const response = await axiosGet(`/Users/GetAddresses?business_id=${business_id}`,);

            const data = response.data;

            if (data.success) {
                setCustomersAddresses(data.data);
            } else {
                console.log("Error While Fetching Customer Addresses", data.message);
            }
        } catch (error) {
            console.log("Oops Something Went Wrong", error);
        }
    };

    const dir = localStorage.getItem('dir');

    return (
        <main>
            <div className="page-header">
                <div className="container-fluid d-flex flex-column align-items-center">
                    <nav aria-label="breadcrumb" className="breadcrumb-nav">
                        <div className="container-fluid">
                            <ol className="breadcrumb" dir={dir}>
                                <li className="breadcrumb-item">
                                    <NavLink to="/">{t("home")}</NavLink>
                                </li>
                                <li className="breadcrumb-item">
                                    <NavLink to="/MyAccount">{t("my_account")}</NavLink>
                                </li>
                                <li className="breadcrumb-item active" aria-current="page">
                                    {t("addresses")}
                                </li>
                            </ol>
                        </div>
                    </nav>
                    <h1>{t("addresses")}</h1>
                </div>
            </div>
            <div className="container-fluid account-container custom-account-container">
                <div className="row">
                    <AccountSiderBar />
                    <div className={`col-12 col-lg-9 order-lg-last order-1 tab-content ${dir === 'rtl' ? 'text-right' : ''}`}>
                        <div className="tab-pane fade show active" id="address" role="tabpanel">
                            <div className="addresses-content">
                                <div className="address">
                                    <div className="card">
                                        <div className="card-body">
                                            <p className="card-text">
                                                {t("manage_address_line")}
                                            </p>
                                            <NavLink
                                                to={`/MyAccount/ManageAddress`}
                                                className="btn btn-default address-action link-to-tab"
                                                style={{ textDecoration: "none", background: '#cc000b', color: "white" }}
                                            >
                                                <i className="sicon-plus align-middle mr-3"></i> {t("add_new_address")}
                                            </NavLink>
                                        </div>
                                    </div>
                                </div>

                                <div className="address">
                                    <div className="card">
                                        <div className="card-header">
                                            <i className="sicon-location-pin align-middle mr-3" /> {t("other_address")}
                                        </div>
                                        <div className="card-body">
                                            <div className="container-fluid">
                                                <div className="row">
                                                    {customersAddresses.map((item) => (
                                                        <div className="col-12 col-sm-6 col-md-4 mb-3" key={`address-key-${item.address_id}`}>
                                                            <AddressCard backUrl={backUrl} onDataChanged={GetAddresses} item={item} />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Addresses;
