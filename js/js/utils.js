// Shared utility functions for formatting API data
export function formatPriceChange(val) {
    if (val === null || val === undefined) return "0.000";
    const formatted = val.toFixed(3);
    return val < 0 ? formatted : `+${formatted}`;
}

export function formatToBillions(val) {
    if (!val) return "0.00";
    return (val / 1000000000).toFixed(2);
}

export function formatCurrency(val) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(val);
}