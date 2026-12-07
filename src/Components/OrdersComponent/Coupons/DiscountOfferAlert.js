
import { useEffect, useState } from "react";
import "./DiscountOfferAlert.css";

const DiscountOfferAlert = ({
    currency = "AED",
    duration = 2500,
}) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const offers = [
        {
            amount: "1,000 AED",
            discount: "2%",
            message: "Spend 1,000 AED and Get",
        },
        {
            amount: "3,000 AED",
            discount: "3%",
            message: "Spend 3,000 AED and Get",
        },
        {
            amount: "5,000 AED or More",
            discount: "5%",
            message: "Spend 5,000 AED or More and Get",
        },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % offers.length);
        }, duration);

        return () => clearInterval(interval);
    }, [duration, offers.length]);

    if (currency?.toUpperCase() !== "AED") return null;

    const activeOffer = offers[activeIndex];

    return (
        <div className="discount-offer-alert">
            <div className="discount-alert-icon">
                <i className="fas fa-tags"></i>
            </div>

            <div className="discount-alert-content">
                <div className="discount-alert-heading">
                    BLACK FRIDAY SPECIAL
                </div>

                <div className="discount-alert-animation" key={activeIndex}>
                    <span>{activeOffer.message}</span>
                    <strong>{activeOffer.discount} OFF</strong>
                </div>

                <div className="discount-alert-validity">
                    Valid from 27th Nov to 1st Dec
                </div>
            </div>

            <div className="discount-alert-fire">
                <i className="fas fa-fire"></i>
            </div>
        </div>
    );
};

export default DiscountOfferAlert;
