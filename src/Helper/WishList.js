// wishlistFunctions.js
import axios from 'axios';



const addToWishlist = async (partDetails, apiURL, token) => {
  const business_id = localStorage.getItem('business_id');

  try {

    const headers = {
      'token': token,
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    };

    const CartData = {
      business_id,
      part_id: partDetails.basic_info.part_id,
      part_uid: partDetails.basic_info.parts_price_id,
      part_qty: 1,
    };
    const { data } = await axios.post(
      `${apiURL}/Carts/AddToWishlist`,
      CartData,
      { headers }
    );

    if (data.success) {
    } else {
      console.error(data.message);

    }
  } catch (error) {
    console.error(`Error adding part ${partDetails.basic_info.part_id} to wishlist:`, error);

  }
};

export default addToWishlist;
