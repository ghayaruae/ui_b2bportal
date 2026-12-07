import React, { useState } from 'react';
import GoogleMapsSearch from './GoogleMapsSearch';

const ManageAddress = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [country, setCountry] = useState('');
  const [completeAddress, setCompleteAddress] = useState('');
  const [apartment, setApartment] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [mobileNumber1, setMobileNumber1] = useState('');
  const [mobileNumber2, setMobileNumber2] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [selected, setSelected] = useState(false);
  const [countryCode, setCountryCode] = useState('');

  const handleAddressSelect = (address, city, zipCode) => {
    setCompleteAddress(address);
    setCity(city);
    setPincode(zipCode);
  };

  return (
    <div>
      <h2>Manage Address</h2>
      <GoogleMapsSearch onAddressSelect={handleAddressSelect} />
      <form>
        <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First Name" />
        <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Last Name" />
        <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Company Name" />
        <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Country" />
        <input type="text" value={completeAddress} onChange={(e) => setCompleteAddress(e.target.value)} placeholder="Complete Address" />
        <input type="text" value={apartment} onChange={(e) => setApartment(e.target.value)} placeholder="Apartment" />
        <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" />
        <input type="text" value={state} onChange={(e) => setState(e.target.value)} placeholder="State" />
        <input type="text" value={pincode} onChange={(e) => setPincode(e.target.value)} placeholder="Pincode" />
        <input type="text" value={mobileNumber1} onChange={(e) => setMobileNumber1(e.target.value)} placeholder="Mobile Number 1" />
        <input type="text" value={mobileNumber2} onChange={(e) => setMobileNumber2(e.target.value)} placeholder="Mobile Number 2" />
        <input type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} placeholder="Contact Email" />
        <button type="submit">Save Address</button>
      </form>
    </div>
  );
};

export default ManageAddress;