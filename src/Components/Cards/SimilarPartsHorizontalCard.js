import React, { useContext, useRef, useState } from 'react'
import { ConfigContext } from '../../Context/ConfigContext'
import { NavLink, useNavigate } from 'react-router-dom';
import { default_image } from '../../Images';
import Config from '../../appConfig';
import { UseRewardsPoints } from '../GlobalFunctions';
import { toast } from 'react-toastify';
import { AddToCartNotifier } from '../CartComponents';
import { CartsContext } from '../../Context/CartsContext';
import slugify from 'slugify';

const SimilarPartsHorizontalCard = ({ similarParts, saveScrollPosition }) => {

  const { currency, business_delivery_days, business_type, setIsCartDropdownOpen } = useContext(ConfigContext);
  const {
    AddToCart,
    GetCartItemQty,
    GetStockPolicyItem
  } = useContext(CartsContext);
  const isAddingRef = useRef(false);
  const navigate = useNavigate();
  const [addToCartLoading, setAddToCartLoading] = useState(false);


  const handleAddToCart = async (part, url) => {
    if (isAddingRef.current) return;
    isAddingRef.current = true;

    try {
      setAddToCartLoading(true);

      const prev_qty = Number(await GetCartItemQty(part?.ART_SEARCH_NUMBER));

      const stock = Number(part?.stock_available_qty);

      if (!stock) {
        toast.success(
          <AddToCartNotifier
            item_name={"We dont have stock for this part"}
            item_img={""}
          />
        );
        return;
      }

      // Get Stock Policy
      const stockPolicy = await GetStockPolicyItem(
        part?.ART_SEARCH_NUMBER,
        part?.stock_oe,
        part?.stock_sup_id,
        part?.stock_brand_name
      );

      const minQty = Number(stockPolicy?.policy_min_qty || 1);

      // Default quantity
      let addQty = minQty;

      // Remaining stock after cart quantity
      const remainingStock = stock - prev_qty;

      // If remaining stock is less than min qty, add remaining stock
      if (remainingStock < minQty && remainingStock > 0) {
        addQty = remainingStock;
      }

      if (remainingStock >= addQty) {

        const partImg = part?.MEDIA_SOURCE ? part.MEDIA_SOURCE : default_image;

        const item = {
          ART_ID: part?.ART_ID,
          ART_ARTICLE_NR: part?.ART_SEARCH_NUMBER,
          PRODUCT_GROUP_EN: part?.ART_PRODUCT_NAME,
          stock_price_mrp: part?.stock_price_mrp,
          VD_BB_PRICE: part?.stock_bb_price,
          VD_BG_PRICE: part?.stock_bg_price,
          ART_SUP_ID: part?.stock_sup_id || 0,
          ART_SUP_BRAND: part?.stock_brand_name,
          inventory_store_id: part?.inventory_store_id,
          stock_oe: part?.stock_oe ?? 0,
          VD_QTY: stock,
          stock_delivery_days: part?.stock_delivery_days,
        };

        await AddToCart(item, addQty, partImg, url);

        setIsCartDropdownOpen(true);
        window.scrollTo(0, 0);

      } else {

        toast.success(
          <AddToCartNotifier
            item_name={"We dont have enough stock for this part"}
            item_img={""}
          />
        );

      }

    } catch (error) {
      console.log("handleAddToCart Error:", error);
    } finally {
      setAddToCartLoading(false);
      isAddingRef.current = false;
    }
  };


  return (
    <div className="table-responsive">
      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th width="10">SR No.</th>
            <th style={{ verticalAlign: 'middle' }} width="400">Part Name</th>
            <th style={{ minWidth: '80px', verticalAlign: 'middle' }}>Brands</th>
            <th style={{ minWidth: '80px', verticalAlign: 'middle' }}>Picture</th>
            <th style={{ verticalAlign: 'middle' }}>Available QTY</th>
            <th style={{ verticalAlign: 'middle' }}>
              Offer Price <small style={{ color: "red", fontWeight: "bold" }}>excl. 5.0% VAT</small>
            </th>
            {
              currency.toLowerCase() !== "usd" &&
              <th style={{ verticalAlign: 'middle' }}>Delivery Days</th>
            }
            <th style={{ verticalAlign: 'middle' }}>Details</th>
            <th style={{ verticalAlign: 'middle' }}>Buy</th>
          </tr>
        </thead>
        <tbody>
          {
            similarParts?.map((part, index) => {

              const afmBrandImage = `${Config.statement_api}/public/suppliers_logo/${part?.SUP_LOGO_NAME}`;
              const beforePrice = business_type === 1 ? part?.stock_before_bg_price : part?.stock_before_bb_price;
              const display_price = Number(business_type) === 1 ? Number(part.stock_bg_price).toFixed(2) : Number(part.stock_bb_price).toFixed(2)
              const get_rewards_points = UseRewardsPoints(display_price);

              const OE_part_slug = slugify(`${part.ART_PRODUCT_NAME}`.toLowerCase()) +
                "-" +
                slugify(`${part.ART_SEARCH_NUMBER}`.toLowerCase())
                +
                `/${part?.stock_brand_name}`
                ;

              const part_slug =
                slugify(
                  part?.ART_PRODUCT_NAME
                    ?.toString()
                    .trim()
                    .replace(/,/g, "")
                    .replace(/\s+/g, "-")
                    .toLowerCase()
                ) +
                "-" +
                slugify(part?.ART_SEARCH_NUMBER?.toString().toLowerCase()) +
                "-" +
                slugify(part?.ART_SUP_ID?.toString().toLowerCase());

              const url = part.ART_TYPE === 'OENumber' ? `/OE-Spare-Parts/Details/${OE_part_slug}` : `/Spare-Parts/Details/${part_slug}`

              return (
                <tr key={part.ART_ID}>

                  <td>{index + 1}</td>

                  <td style={{ verticalAlign: 'middle' }}>
                    <NavLink to={url} onClick={saveScrollPosition}>
                      {part && part.ART_PRODUCT_NAME} {part?.ART_SEARCH_NUMBER} {part?.stock_brand_name}
                    </NavLink>
                  </td>

                  <td>
                    <NavLink to={url} onClick={saveScrollPosition}>
                      <img
                        src={`${part?.ART_TYPE === 'OENumber' ? part?.MFA_BRAND_IMG_URL : afmBrandImage}`}
                        style={{ width: '50px' }}
                        alt={part?.ART_PRODUCT_NAME}
                      />
                    </NavLink>
                  </td>

                  <td>
                    <NavLink to={url} onClick={saveScrollPosition}>
                      <img
                        src={`${part.MEDIA_SOURCE ? part.MEDIA_SOURCE : default_image}`}
                        style={{ width: '50px' }}
                        alt={part?.ART_PRODUCT_NAME}
                      />
                    </NavLink>
                  </td>

                  <td style={{ verticalAlign: 'middle' }}>
                    {part?.stock_available_qty > 0 ? part?.stock_available_qty
                      :
                      <div className="text-center">
                        <span className="badge badge-danger">Out of stock</span>
                      </div>
                    }
                  </td>

                  <td style={{ verticalAlign: "middle" }}>
                    <div>
                      <div
                        className="d-flex align-items-center"
                        style={{
                          gap: "8px",
                          whiteSpace: "nowrap"
                        }}
                      >
                        <span style={{ fontWeight: "bold", fontSize: "22px" }}>
                          {part?.display_price}
                        </span>

                        {beforePrice > 0 && beforePrice > display_price && (
                          <small
                            className="text-muted"
                            style={{ whiteSpace: "nowrap" }}
                          >
                            Was:{" "}
                            <del>
                              {beforePrice.toFixed(2)}{currency?.toUpperCase()}
                            </del>
                          </small>
                        )}
                      </div>

                      {
                        currency.toLowerCase() !== "usd" &&
                        <div
                          style={{
                            fontSize: "12px",
                            marginTop: "4px",
                            fontWeight: 500
                          }}
                        >
                          <span style={{ color: "#000" }}>
                            Earn {" "}
                          </span>

                          <span className="text-primary" style={{ fontWeight: 700 }}>
                            {get_rewards_points} Points {" "}
                          </span>

                          <span style={{ color: "#000" }}>
                            on This Product
                          </span>
                        </div>
                      }
                    </div>
                  </td>



                  {
                    currency.toLowerCase() !== "usd" &&
                    <td style={{ verticalAlign: 'middle' }}>
                      {(() => {
                        const total =
                          (part?.stock_delivery_days || 0) +
                          (business_delivery_days || 0);

                        if (total === 0) return "Same Day";

                        return `${total} ${total === 1 ? "Day" : "Days"}`;
                      })()}
                    </td>
                  }

                  <td style={{ verticalAlign: 'middle' }}>
                    <button
                      onClick={() => {
                        navigate(url);
                        saveScrollPosition();
                      }}
                      className="btn btn-sm btn-info"> <i className="fas fa-info-circle"></i> Details </button>
                  </td>

                  <td style={{ verticalAlign: 'middle' }}>
                    <div className="btn-group" role="group" aria-label="Cart and Favorite">

                      <button
                        className="btn btn-sm btn-dark"
                        type="button"
                        onClick={() => handleAddToCart(part, url)}
                        disabled={addToCartLoading || isAddingRef.current || (business_type === 1 ? Number(part.stock_bg_price) === 0 : Number(part.stock_bb_price) === 0)}
                      >
                        <i className="fas fa-cart-plus"></i> Buy
                      </button>
                    </div>
                  </td>

                </tr>
              )
            })
          }
        </tbody>
      </table>
    </div>
  )
}

export default SimilarPartsHorizontalCard
