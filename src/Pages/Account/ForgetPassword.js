import axios from "axios";
import React, { useState, useEffect, useContext, useTransition } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { ConfigContext } from "../../Context/ConfigContext";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import { axiosPost } from "../../Apis/axiosMethods";

const ForgetPassword = () => {
    const { apiB2BURL, apiURL, setLoginStatus, setToken } = useContext(ConfigContext);
    const navigate = useNavigate();
    const { t } = useTranslation();
    const dir = localStorage.getItem('dir');
    const [email, setEmail] = useState();
    const [loading, setLoading] = useState(false);
    const [messageType, setMessageType] = useState(0);
    const [responseMessage, setResponseMessage] = useState(true);

    const handleLogin = async (e) => {
        e.preventDefault();
        const { data } = await axiosPost(`/Users/ForgetPassword`, null, { email_address: email });

        if (data.success) {
            setMessageType(1);
            setResponseMessage(data.message);
            setEmail("");
        } else {
            setMessageType(1);
            setResponseMessage(data.message);
            setLoading(false);
        }
    }
    return (
        <main className="main" style={{ direction: dir, textAlign: dir === 'rtl' ? 'right' : 'left' }}>
            <Helmet>
                <title>Forgot Your Password? - {t('site_name')}</title>
                <meta name="description" content={`Can't remember your password? Reset it easily with ${t('site_name')} and regain access to your account.`} />

                <meta name="robots" content="noindex, nofollow" />
                <meta property="og:title" content={`Forgot Your Password? - ${t('site_name')}`} />
                <meta property="og:description" content={`Reset your password securely on ${t('site_name')} and access your account in a few steps.`} />
                <meta property="og:url" content={`${t('site_url')}/Forget-Password`} />
                <meta property="og:type" content="website" />
                <meta property="og:image" content={`${t('site_url')}/static/images/forgot-password.png`} />

                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={`Forgot Your Password? - ${t('site_name')}`} />
                <meta name="twitter:description" content={`Having trouble logging in? Reset your password quickly on ${t('site_name')} and regain access to your account.`} />
                <meta name="twitter:image" content={`${t('site_url')}/static/images/forgot-password.png`} />

                <link rel="canonical" href={`${t('site_url')}/forgot-password`} />
            </Helmet>

            <div className="" >
                <div className="col-12 brand-sidebar" style={{ height: '100px' }}>
                    <div className="">
                        <img
                            src={`/assets/images/Logo/car7_transparent_powered_by.png`}
                            className="logo"
                            onClick={() => window.location = '/'}
                            alt="Ghayar Logo"
                        />
                    </div>
                </div>
                <div className="col-12 mx-auto px-3">
                    <div className="row justify-content-center">
                        <div className="col-12 col-sm-10 col-md-8 col-lg-5">
                            <div className="heading mb-1 mt-5">
                                <h2 className="title">{t('forget_password')}</h2>
                            </div>
                            <form onSubmit={handleLogin}>
                                <label htmlFor="login-email">
                                    {t('email_address')}
                                    (<span className="required">*</span>)
                                </label>


                                <input type="email" className="form-input form-wide" id="email_address" name="email_address" placeholder="Enter your registered email address" required value={email} onChange={(e) => setEmail(e.target.value)} />

                                <br />

                                {
                                    messageType === 1 &&
                                    <div className="alert alert-success">
                                        Your password reset link has been sent to your registered email address. Please follow the instructions in the email to reset your password.
                                    </div>
                                }

                                {
                                    messageType === 2 &&
                                    <div className="alert alert-danger">
                                        The email address is not registered with us. Please enter a valid registered email address.
                                    </div>
                                }
                                {
                                    loading === false ?
                                        <button type="submit" className="btn btn-dark btn-md w-100"> {t('reset_password')} </button>
                                        : <button type="button" disabled className="btn btn-dark btn-md w-100"> {t('reset_password')} </button>
                                }
                                <br />

                            </form>
                        </div>
                    </div>
                </div>
            </div>

        </main>
    );
}

export default ForgetPassword;