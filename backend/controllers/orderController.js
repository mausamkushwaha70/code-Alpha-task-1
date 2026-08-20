let orders = [];
let nextOrderId = 1;

const createOrder = (req, res) => {
  const { customerName, address, items, total } = req.body;

  if (!customerName || !address || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Customer name, address and cart items are required.' });
  }

  const order = {
    id: nextOrderId++,
    customerName,
    address,
    items,
    total: Number(total) || 0,
    status: 'Order placed'
  };

  orders.push(order);

  res.status(201).json({ message: 'Order placed successfully', order });
};

module.exports = { createOrder };
