import { useContext, useState } from "react";
import axios from 'axios';
import { ConfigContext } from "../../../Context/ConfigContext";
import Swal from "sweetalert2";

const UserInfo = ({ nextStep, setbusiness_id }) => {

    const { apiB2BURL } = useContext(ConfigContext)

    const [state, setState] = useState({
        ownerName: "",
        businessName: "",
        email: "",
        phoneNumber: "",
        creditExpiryDate: "",
        creditAmount: "",
    })

    const handleChange = (e) => {
        const { name, value } = e.target;
        setState((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const body = {
                business_name: state?.businessName,
                business_contact_person: state?.ownerName,
                business_contact_number: state?.phoneNumber,
                business_email: state?.email,
                business_credit_limit: state?.creditAmount,
                business_level_id: 0,
                business_credit_expiry: state?.creditExpiryDate,
            };
            const response = await axios.post(`${apiB2BURL}/Admin/Masters/BusinessRegistration`, body)
            if (response?.data?.success) {
                Swal.fire({
                    title: 'Success!',
                    text: response?.data?.message,
                    icon: 'success',
                    confirmButtonText: 'OK',
                }).then((result) => {
                    if (result.isConfirmed) {
                        nextStep();
                        setbusiness_id(response?.data?.business_id);
                    }
                });
            }
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="row">
                <div className="col-md-6">
                    <div className="form-group">
                        <label htmlFor="login-email">
                            Owner Name
                            <span className="required"> *</span>
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            name="ownerName"
                            placeholder="Enter Owner name..."
                            value={state?.ownerName}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="form-group">
                        <label htmlFor="login-email">
                            Business Name
                            <span className="required"> *</span>
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Business name..."
                            name="businessName"
                            value={state?.businessName}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="form-group">
                        <label htmlFor="login-email">
                            Phone Number
                            <span className="required"> *</span>
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Phone Number..."
                            name="phoneNumber"
                            value={state?.phoneNumber}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="form-group">
                        <label htmlFor="login-email">
                            Business Email
                            <span className="required"> *</span>
                        </label>
                        <input
                            type="email"
                            className="form-control"
                            name="email"
                            placeholder="Enter Business Email..."
                            value={state?.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                {/* <div className="col-md-6">
                    <div className="form-group">
                        <label htmlFor="login-email">
                            Credit Expiry Date
                            <span className="required"> *</span>
                        </label>
                        <input
                            type="date"
                            className="form-control"
                            name="creditExpiryDate"
                            placeholder="Enter Credit Expiry Date..."
                            value={state?.creditExpiryDate}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="form-group">
                        <label htmlFor="login-email">
                            Credit Amount
                            <span className="required"> *</span>
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Credit Amount..."
                            name="creditAmount"
                            value={state?.creditAmount}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div> */}

                <div className="col-md-6">
                    <div className="form-group">
                    </div>
                </div>
                <div className="col-md-3"></div>
                <div className="col-md-3 d-flex justify-content-center align-items-center">
                    <button onClick={() => nextStep(2)} type='submit' className='login-button py-3'>Next</button>
                </div>

            </div>

        </form>
    )
}

export default UserInfo
