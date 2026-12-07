import React from 'react'

const RedeemOfferDescription = ({ description }) => {

    return (
        <div className="tab-pane fade show active">
            <div className="row">
                <div className="col-md-12 p-3 mb-3">
                    <div
                        className="offer_description_content"
                        dangerouslySetInnerHTML={{ __html: description?.business_redeem_long_description }}
                    />
                </div>
            </div>
        </div>
    )
}

export default RedeemOfferDescription
