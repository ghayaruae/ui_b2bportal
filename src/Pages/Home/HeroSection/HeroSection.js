import React, { useContext, useEffect, useState } from "react";
import "./HeroSection.css";

import { ConfigContext } from "../../../Context/ConfigContext";
import { axiosGet } from "../../../Apis/axiosMethods";

const StatItem = ({ number, label }) => (
    <div className="hero-stat-item">
        <div className="hero-stat-text">
            <h2>{number}</h2>
            <p>{label}</p>
        </div>
    </div>
);

const HeroSection = () => {
    const { business_id, vehicleType } = useContext(ConfigContext);

    const [businessInfo, setBusinessInfo] = useState({});
    const [dashboardData, setDashboardData] = useState({});

    const BusinessInfo = async () => {
        try {
            const response = await axiosGet(`/Users/GetBusinessInfo`, { business_id });

            if (response?.data?.success) {
                setBusinessInfo(response?.data?.data?.[0] || {});
                setDashboardData(response?.data || {});
            }
        } catch (error) {
            console.log("error", error);
        }
    };

    useEffect(() => {
        if (business_id) {
            BusinessInfo();
        }
    }, [business_id]);

    const DEFAULT_STATS = [
        {
            number: dashboardData.totalOrders || 0,
            label: "Total Orders",
        },
        {
            number: dashboardData.inProcessOrders || 0,
            label: "Processing Orders",
        },
        {
            number: dashboardData.totalDelivered || 0,
            label: "Delivered Orders",
        },
        {
            number: businessInfo.business_reward_points_balance || 0,
            label: "Reward Points",
        },
    ];

    return (
        <div className="container-fluid hero-main-container">
            <div className={`hero-banner ${Number(vehicleType) === 1 ? "truck-banner" : "car-banner"}`}>

                {/* Business Name */}
                <div className="hero-welcome">
                    <div className="welcome-content">
                        <p className="hero-business-name">
                            <span className="welcome-line" />
                            {businessInfo?.business_name || ""}
                        </p>
                    </div>
                </div>

                {/* Dashboard Statistics */}
                <div className="hero-stats">
                    {DEFAULT_STATS.map((item) => (
                        <StatItem
                            key={item.label}
                            number={item.number}
                            label={item.label}
                        />
                    ))}
                </div>

            </div>
        </div >
    );
};

export default HeroSection;
