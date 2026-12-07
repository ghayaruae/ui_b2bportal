import React from 'react';

const NoDataCard = () => {
    return (
        <>
            <div className="card out-of-stock-card">
                <div className="out-of-stock-icon">
                    <i className="fas fa-exclamation-circle"></i>
                </div>

                <div className="out-of-stock-title">
                    Temporarily Out of Stock
                </div>

                <div className="out-of-stock-text">
                    This part is currently unavailable and will be restocked soon.
                    Our team is updating inventory to make it available shortly.
                    <br /><br />
                    Thank you for your patience. Please check back again soon for updates.
                </div>
            </div>

            <style>
                {`
          .out-of-stock-card {
            border: 1px solid #e0e0e0;
            border-left: 6px solid #ff4b4b;
            border-radius: 12px;
            padding: 35px 30px;
            background: #ffffff;
            box-shadow: 0px 4px 14px rgba(0,0,0,0.07);
            text-align: center;
            max-width: 650px;
            margin: 50px auto;
            font-family: 'Montserrat', Arial, sans-serif;
          }

          .out-of-stock-icon {
            font-size: 50px;
            color: #ff4b4b;
            margin-bottom: 15px;
          }

          .out-of-stock-title {
            font-size: 22px;
            font-weight: 600;
            color: #0d1f2a;
            margin-bottom: 12px;
          }

          .out-of-stock-text {
            font-size: 15px;
            color: #4a5a67;
            line-height: 1.7;
            max-width: 500px;
            margin: 0 auto;
          }
        `}
            </style>
        </>
    );
};

export default NoDataCard;
