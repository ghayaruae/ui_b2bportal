import React, { useContext, useEffect, useState, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { ConfigContext } from '../../../Context/ConfigContext';
import axios from 'axios';

// simple in-memory cache (VERY IMPORTANT for 429)
const imageCache = {};

const PartImage = ({ url, part }) => {
    const { apiURL, b2cURL } = useContext(ConfigContext);

    const [partImageFullURL, setPartImageFullURL] = useState(
        `${apiURL}/public/placeholder_category.jpeg`
    );

    const isFetchedRef = useRef(false);

    // ✅ safe clean part number
    const cleanPartNumber = part?.ART_SEARCH_NUMBER
        ? part.ART_SEARCH_NUMBER.trim().replace(/[^a-zA-Z0-9]/g, '')
        : '';

    const FetchOEMedias = async () => {
        if (!cleanPartNumber) return;

        // ✅ Cache check (prevents 429)
        if (imageCache[cleanPartNumber]) {
            setPartImageFullURL(imageCache[cleanPartNumber]);
            return;
        }

        try {
            const response = await fetch(
                `${b2cURL}?part_number=${cleanPartNumber}`
            );

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const data = await response.json();

            const imageURL = data?.data?.[0]?.image_full_path;

            if (imageURL) {
                imageCache[cleanPartNumber] = imageURL; // save in cache
                setPartImageFullURL(imageURL);
            }

        } catch (error) {
            console.error("OEM Media Error:", error.message);
        }
    };


    // ✅ runs ONLY once per part number
    useEffect(() => {
        if (!isFetchedRef.current) {
            isFetchedRef.current = true;
            FetchOEMedias();
        }
    }, [cleanPartNumber]);

    return (
        <NavLink to={url}>
            <img
                src={partImageFullURL}
                onError={(e) => {
                    e.target.src = `${apiURL}/public/placeholder_category.jpeg`;
                }}
                style={{ width: '50px', objectFit: 'contain' }}
                alt={part?.PRODUCT_GROUP_EN || 'Part Image'}
            />
        </NavLink>
    );
};

export default PartImage;
