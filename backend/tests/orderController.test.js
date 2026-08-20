const test = require('node:test');
const assert = require('node:assert/strict');

const { createOrder } = require('../controllers/orderController');

test('createOrder rejects invalid cart payloads', () => {
  const req = {
    body: {
      customerName: 'Alice',
      address: '123 Main St',
      items: [{ id: 1, name: 'T-shirt', price: 100, quantity: 0 }],
      total: 0
    }
  };

  const res = {
    statusCode: null,
    payload: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.payload = data;
      return this;
    }
  };

  const result = createOrder(req, res);

  assert.equal(result, undefined);
  assert.equal(res.statusCode, 400);
  assert.match(res.payload.message, /valid cart items/i);
});

test('createOrder stores a valid order and computes total server-side', () => {
  const req = {
    body: {
      customerName: 'Bob',
      address: '456 Park Ave',
      items: [
        { id: 1, name: 'T-shirt', price: 100, quantity: 2 },
        { id: 2, name: 'Sneakers', price: 300, quantity: 1 }
      ],
      total: 999
    }
  };

  const res = {
    statusCode: null,
    payload: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.payload = data;
      return this;
    }
  };

  createOrder(req, res);

  assert.equal(res.statusCode, 201);
  assert.equal(res.payload.order.total, 500);
  assert.equal(res.payload.order.status, 'Order placed');
  assert.equal(res.payload.order.items.length, 2);
});
