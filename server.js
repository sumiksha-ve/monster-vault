const express = require("express");
const db = require("./database");

const app = express();

const PORT = 3000;

app.use(express.json());

app.use(express.static("public"));


app.post("/register", (req, res) => {

    const { name, email, password } = req.body;

    try {

        const statement = db.prepare(`
            INSERT INTO users (name, email, password)
            VALUES (?, ?, ?)
        `);

        statement.run(name, email, password);

        res.json({
            success: true,
            message: "Registration successful! 🎉"
        });

    } catch (error) {

        if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {

            res.json({
                success: false,
                message: "This email is already registered."
            });

        } else {

            console.log(error);

            res.json({
                success: false,
                message: "Registration failed."
            });

        }
    }
});
app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const user = db.prepare(`
        SELECT * FROM users
        WHERE email = ? AND password = ?
    `).get(email, password);

    if (user) {

    res.json({
        success: true,
        message: "Login successful! Welcome to Monster Vault! ⚡",
        user_id: user.id
    });

}else {

        res.json({
            success: false,
            message: "Invalid email or password."
        });

    }

});
app.get("/products", (req, res) => {

    const products = db.prepare(`
        SELECT * FROM products
    `).all();

    res.json(products);

});
app.get("/products/:id", (req, res) => {

    const product = db.prepare(`
        SELECT * FROM products
        WHERE id = ?
    `).get(req.params.id);

    res.json(product);

});
app.post("/orders", (req, res) => {

    const { user_id, total } = req.body;

    try {

        const statement = db.prepare(`
            INSERT INTO orders (user_id, total, order_date)
            VALUES (?, ?, ?)
        `);

        statement.run(
            user_id,
            total,
            new Date().toISOString()
        );

        res.json({
            success: true,
            message: "Order placed successfully! 🎉"
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: "Order processing failed."
        });

    }

});
app.listen(PORT, () => {
    console.log(`Monster Vault server is running at http://localhost:${PORT}`);
});