import dayjs from "dayjs";

export const calculateOrderAmount = (subTotal = 0, blackFridayDiscount = 0, vatPercentage = 5) => {
    const total = Number(subTotal) || 0;
    const discount = Number(blackFridayDiscount) || 0;
    const vatRate = Number(vatPercentage) || 0;

    const discountAmount = (total * discount) / 100;
    const taxableAmount = total - discountAmount;
    const vatAmount = (taxableAmount * vatRate) / 100;
    const grandTotal = taxableAmount + vatAmount;

    return {
        subTotal: Number(total.toFixed(2)),
        blackFridayDiscount: Number(discount.toFixed(2)),
        discountAmount: Number(discountAmount.toFixed(2)),
        taxableAmount: Number(taxableAmount.toFixed(2)),
        vatPercentage: vatRate,
        vatAmount: Number(vatAmount.toFixed(2)),
        grandTotal: Number(grandTotal.toFixed(2))
    };
};

export const isBlackFridayOrder = (date) => {
    if (!date) return false;

    const orderDate = dayjs(date).format("YYYY-MM-DD");

    return orderDate >= "2026-11-27" &&
        orderDate <= "2026-12-01";
};