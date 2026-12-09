var express = require('express');
var mysql = require('mysql2');
var cors = require('cors');
var path = require('path');

var app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

var db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'hodo_ramen_db',
    port: 3306
});

db.connect(function (err) {
    if (err) {
        console.log('MySQL connection error:', err.message);
        return;
    }
    console.log('Connected to hodo_ramen_db!');
});

app.get('/api/menu', function (req, res) {
    db.query('SELECT * FROM MENU_ITEM', function (err, rows) {
        if (err) return res.status(500).json({ error: err.sqlMessage });
        res.json(rows);
    });
});

app.post('/api/register', function (req, res) {
    var full_name = req.body.full_name;
    var phone_number = req.body.contact_no || req.body.phone_number || req.body.phone;
    var email = req.body.email;
    var password = req.body.password;

    db.query(
        'INSERT INTO CUSTOMER (full_name, phone_number, email, password) VALUES (?, ?, ?, ?)',
        [full_name, phone_number, email, password],
        function (err, result) {
            if (err) return res.status(400).json({ error: err.sqlMessage });
            res.json({
                role: 'customer',
                user: {
                    customer_id: result.insertId,
                    full_name: full_name,
                    phone_number: phone_number,
                    email: email
                }
            });
        }
    );
});

app.post('/api/login', function (req, res) {
    var email = req.body.email;
    var password = req.body.password;

    if (email === 'alf@hodoramen.ph' && password === 'admin1234') {
        return res.json({
            role: 'admin',
            user: {
                admin_id: 1,
                full_name: 'Alf',
                email: 'alf@hodoramen.ph',
                role: 'Owner / Head Chef'
            }
        });
    }

    db.query('SELECT * FROM CUSTOMER WHERE email = ? AND password = ?', [email, password], function (err, rows) {
        if (err) return res.status(500).json({ error: err.sqlMessage });
        if (rows.length > 0) {
            return res.json({ role: 'customer', user: rows[0] });
        }
        res.status(401).json({ error: 'Invalid email or password.' });
    });
});

app.get('/api/orders', function (req, res) {
    var sql = 'SELECT o.order_id, c.full_name, o.order_type, o.order_date, o.order_status, o.total_amount ' +
              'FROM ORDERS o JOIN CUSTOMER c ON o.customer_id = c.customer_id ORDER BY o.order_id DESC';
    db.query(sql, function (err, rows) {
        if (err) return res.status(500).json({ error: err.sqlMessage });
        res.json(rows);
    });
});

app.get('/api/orders/:customerId', function (req, res) {
    var customerId = req.params.customerId;
    var sql = 'SELECT * FROM ORDERS WHERE customer_id = ? ORDER BY order_id DESC';
    db.query(sql, [customerId], function (err, rows) {
        if (err) return res.status(500).json({ error: err.sqlMessage });
        res.json(rows);
    });
});

app.post('/api/orders', function (req, res) {
    var customer_id = req.body.customer_id || 1;
    var order_type = req.body.order_type;
    var items = req.body.items;
    var total_amount = req.body.total_amount;

    db.query(
        'INSERT INTO ORDERS (customer_id, order_type, order_status, total_amount) VALUES (?, ?, "Pending", ?)',
        [customer_id, order_type, total_amount],
        function (err, orderRes) {
            if (err) return res.status(400).json({ error: err.sqlMessage });
            var newOrderId = orderRes.insertId;

            var values = [];
            for (var i = 0; i < items.length; i++) {
                var item = items[i];
                var firmness = item.cat === 'ramen' ? 'Regular' : 'N/A';
                values.push([newOrderId, item.item_id, item.quantity, firmness, 1, item.subtotal]);
            }

            db.query(
                'INSERT INTO ORDER_ITEM (order_id, item_id, quantity, noodle_firmness, spice_level, subtotal) VALUES ?',
                [values],
                function (err2) {
                    if (err2) return res.status(400).json({ error: err2.sqlMessage });
                    res.json({ order_id: newOrderId });
                }
            );
        }
    );
});

app.put('/api/orders/:orderId/status', function (req, res) {
    var orderId = req.params.orderId;
    var order_status = req.body.order_status;
    db.query('UPDATE ORDERS SET order_status = ? WHERE order_id = ?', [order_status, orderId], function (err) {
        if (err) return res.status(400).json({ error: err.sqlMessage });
        res.json({ message: 'Status updated' });
    });
});

app.get('/api/reservations', function (req, res) {
    var sql = 'SELECT r.reservation_id, c.full_name, r.reservation_date, r.reservation_time, r.party_size, r.status ' +
              'FROM RESERVATION r JOIN CUSTOMER c ON r.customer_id = c.customer_id ORDER BY r.reservation_id DESC';
    db.query(sql, function (err, rows) {
        if (err) return res.status(500).json({ error: err.sqlMessage });
        res.json(rows);
    });
});

app.post('/api/reservations', function (req, res) {
    var customer_id = req.body.customer_id || 1;
    var reservation_date = req.body.reservation_date;
    var reservation_time = req.body.reservation_time;
    var party_size = req.body.party_size;

    db.query(
        'INSERT INTO RESERVATION (customer_id, reservation_date, reservation_time, party_size, status) VALUES (?, ?, ?, ?, "Pending")',
        [customer_id, reservation_date, reservation_time, party_size],
        function (err, result) {
            if (err) return res.status(400).json({ error: err.sqlMessage });
            res.json({ reservation_id: result.insertId });
        }
    );
});

app.listen(3000, function () {
    console.log('Website live at http://localhost:3000');
});