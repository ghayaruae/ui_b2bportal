import React from 'react';
import './HorizontalDeliveryDaysComponent.css';

const HorizontalDeliveryDaysComponent = ({ stock_delivery_days, business_delivery_days }) => {
    const totalDays = (stock_delivery_days || 0) + (business_delivery_days || 0);

    const deliveryText =
        totalDays === 0
            ? "Same Day"
            : `${totalDays} ${totalDays === 1 ? "Working Day" : "Working Days"}`;

    return (
        <div className="horizontal-delivery-gif-container mt-1 mb-1">
            <img
                src="/assets/images/gif/delivery_component.gif"
                alt=""
                className="delivery-gif-background"
            />

            <div className="horizontal-delivery-gif-text">
                <div className="horizontal-delivery-gif-heading">
                    ESTIMATED DELIVERY
                </div>

                <div className="delivery-gif-subtext">
                    Within <span>{deliveryText}</span>
                </div>
            </div>
        </div>
    );
};

export default HorizontalDeliveryDaysComponent;