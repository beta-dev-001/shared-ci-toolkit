exports.available = (stock, reserved) => Math.max(0, stock - reserved);
