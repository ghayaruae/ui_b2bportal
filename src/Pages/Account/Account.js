import React, { useEffect, useContext, useRef } from "react";
import { ConfigContext } from "../../Context/ConfigContext";
import { NavLink } from "react-router-dom";
import AccountSiderBar from "./AccountSideBar";
import { useTranslation } from "react-i18next";

const Account = () => {
    const { currency } = useContext(ConfigContext);
    const { t } = useTranslation();

    const saveScrollPosition = () => {
        sessionStorage.setItem(
            "my_account_page_scroll",
            window.scrollY.toString()
        );
    };

    const hasRestoredScroll = useRef(false);

    useEffect(() => {
        if (hasRestoredScroll.current) return;

        const savedPosition = sessionStorage.getItem(
            "my_account_page_scroll"
        );

        if (savedPosition === null) return;

        const targetPosition = Number(savedPosition);
        let attempts = 0;

        const restoreScroll = () => {
            window.scrollTo(0, targetPosition);
            attempts++;

            const reachedPosition =
                Math.abs(window.scrollY - targetPosition) <= 2;

            const reachedPageHeight =
                document.documentElement.scrollHeight >=
                targetPosition + window.innerHeight;

            if (
                reachedPosition ||
                reachedPageHeight ||
                attempts >= 20
            ) {
                hasRestoredScroll.current = true;
                sessionStorage.removeItem("my_account_page_scroll");
                return;
            }

            requestAnimationFrame(restoreScroll);
        };

        requestAnimationFrame(restoreScroll);
    }, []);

    const LogoutHandle = () => {
        localStorage.setItem("token", "");
        localStorage.setItem("business_user_id", "");
        localStorage.setItem("business_id", "");
        localStorage.setItem("user_name", "");
        localStorage.setItem("business_name", "");
        localStorage.setItem("business_contact_number", "");

        localStorage.removeItem("marqueeRows");
        localStorage.removeItem("business_delivery_days");
        sessionStorage.removeItem("login_to_home");
        localStorage.removeItem("currency");

        window.location = "/Login";
    };

    const dir = localStorage.getItem("dir");

    const accountCardClass =
        "col-6 col-sm-3 col-md-3 col-lg-3 col-xl-3";

    return (
        <main style={{ marginTop: "-10px" }}>
            <div className="page-header">
                <div className="container-fluid d-flex flex-column align-items-center">
                    <nav aria-label="breadcrumb" className="breadcrumb-nav">
                        <div className="container-fluid">
                            <ol className="breadcrumb" dir={dir}>
                                <li className="breadcrumb-item">
                                    <NavLink to="/">
                                        {t("home")}
                                    </NavLink>
                                </li>

                                <li className="breadcrumb-item">
                                    <a
                                        href="#my-account"
                                        style={{ cursor: "pointer" }}
                                    >
                                        {t("my_account")}
                                    </a>
                                </li>

                                <li
                                    className="breadcrumb-item active"
                                    aria-current="page"
                                >
                                    {t("my_account")}
                                </li>
                            </ol>
                        </div>
                    </nav>

                    <h1>{t("my_account")}</h1>
                </div>
            </div>

            <div
                className="container-fluid account-container custom-account-container"
                dir={dir}
            >
                <div className="row justify-content-center">
                    <AccountSiderBar />

                    <div className="col-12 col-lg-9 order-lg-last order-1 tab-content">
                        <div
                            className="tab-pane fade show active"
                            id="address"
                            role="tabpanel"
                        >
                            <div className="dashboard-content">
                                <p>
                                    {t("hello", {
                                        value: localStorage.getItem("first_name"),
                                    })}
                                </p>

                                <div className="mb-4" />

                                <div className="row row-lg">
                                    {/* Orders */}
                                    <div className={accountCardClass}>
                                        <NavLink
                                            className="nav-link"
                                            to="/MyAccount/Orders"
                                            onClick={saveScrollPosition}
                                        >
                                            <div className="feature-box text-center pb-4">
                                                <a
                                                    href="#order"
                                                    className="link-to-tab"
                                                >
                                                    <i className="sicon-social-dropbox" />
                                                </a>

                                                <div className="feature-box-content">
                                                    <h3>{t("orders")}</h3>
                                                </div>
                                            </div>
                                        </NavLink>
                                    </div>

                                    {currency.toLowerCase() !== "usd" && (
                                        <>
                                            {/* Credit Note */}
                                            <div className={accountCardClass}>
                                                <NavLink
                                                    className="nav-link"
                                                    to="/MyAccount/MyCreditNote"
                                                    onClick={saveScrollPosition}
                                                >
                                                    <div className="feature-box text-center pb-4">
                                                        <a
                                                            href="#order"
                                                            className="link-to-tab"
                                                        >
                                                            <i className="sicon-credit-card" />
                                                        </a>

                                                        <div className="feature-box-content">
                                                            <h3>Credit Note</h3>
                                                        </div>
                                                    </div>
                                                </NavLink>
                                            </div>

                                            {/* Credit Statement */}
                                            <div className={accountCardClass}>
                                                <NavLink
                                                    className="nav-link"
                                                    to="/MyAccount/CreditStatement"
                                                    onClick={saveScrollPosition}
                                                >
                                                    <div className="feature-box text-center pb-4">
                                                        <a
                                                            href="#download"
                                                            className="link-to-tab"
                                                        >
                                                            <i className="sicon-list" />
                                                        </a>

                                                        <div className="feature-box-content">
                                                            <h3>Credit Statement</h3>
                                                        </div>
                                                    </div>
                                                </NavLink>
                                            </div>

                                            {/* Rewards */}
                                            <div className={accountCardClass}>
                                                <NavLink
                                                    className="nav-link"
                                                    to="/MyAccount/RedeemPoints"
                                                    onClick={saveScrollPosition}
                                                >
                                                    <div className="feature-box text-center pb-4">
                                                        <a
                                                            href="#download"
                                                            className="link-to-tab"
                                                        >
                                                            <i className="sicon-star" />
                                                        </a>

                                                        <div className="feature-box-content">
                                                            <h3>Rewards</h3>
                                                        </div>
                                                    </div>
                                                </NavLink>
                                            </div>
                                        </>
                                    )}

                                    {/* Addresses */}
                                    <div className={accountCardClass}>
                                        <NavLink
                                            className="nav-link"
                                            to="/MyAccount/ManageAddress"
                                            onClick={saveScrollPosition}
                                        >
                                            <div className="feature-box text-center pb-4">
                                                <a
                                                    href="#address"
                                                    className="link-to-tab"
                                                >
                                                    <i className="sicon-location-pin" />
                                                </a>

                                                <div className="feature-box-content">
                                                    <h3>{t("addresses")}</h3>
                                                </div>
                                            </div>
                                        </NavLink>
                                    </div>

                                    {/* Account Details */}
                                    <div className={accountCardClass}>
                                        <NavLink
                                            className="nav-link"
                                            to="/MyAccount/AccountDetails"
                                            onClick={saveScrollPosition}
                                        >
                                            <div className="feature-box text-center pb-4">
                                                <a
                                                    href="#edit"
                                                    className="link-to-tab"
                                                >
                                                    <i className="icon-user-2" />
                                                </a>

                                                <div className="feature-box-content p-0">
                                                    <h3>{t("account_details")}</h3>
                                                </div>
                                            </div>
                                        </NavLink>
                                    </div>

                                    {/* Request Credit List */}
                                    {currency.toLowerCase() !== "usd" && (
                                        <div className={accountCardClass}>
                                            <NavLink
                                                className="nav-link"
                                                to="/MyAccount/RequestCreditList"
                                                onClick={saveScrollPosition}
                                            >
                                                <div className="feature-box text-center pb-4">
                                                    <a
                                                        href="#edit"
                                                        className="link-to-tab"
                                                    >
                                                        <i className="fas fa-credit-card" />
                                                    </a>

                                                    <div className="feature-box-content p-0">
                                                        <h3>
                                                            Request Credit List
                                                        </h3>
                                                    </div>
                                                </div>
                                            </NavLink>
                                        </div>
                                    )}

                                    {/* Logout */}
                                    <div className={accountCardClass}>
                                        <div
                                            className="feature-box text-center pb-4"
                                            onClick={LogoutHandle}
                                            style={{ cursor: "pointer" }}
                                        >
                                            <i className="sicon-logout" />

                                            <div className="feature-box-content p-0">
                                                <h3>{t("logout")}</h3>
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

export default Account;