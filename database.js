const Database = require("better-sqlite3");

const db = new Database("monster_vault.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price REAL NOT NULL,
        image TEXT,
        bestSeller INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        total REAL NOT NULL,
        order_date TEXT NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id)
    );
`);

console.log("Monster Vault database is ready!");
const productCount = db.prepare("SELECT COUNT(*) AS count FROM products").get();

if (productCount.count === 0) {
    const insertProduct = db.prepare(`
        INSERT INTO products (name, price, image, bestSeller)
        VALUES (?, ?, ?, ?)
    `);

    const products = [
        ["Monster Original", 150, "images/original.png.png", 1],
        ["Monster Ultra White", 170, "images/ultrawhite.png.png", 0],
        ["Monster Mango Loco", 180, "images/mongoloco.png.png", 1],
        ["Monster Pipeline Punch", 185, "images/pipelinepunch.png.png", 0],
        ["Monster Ultra Blue", 165, "images/ultrablue.png.png", 1],
        ["Monster Pacific Punch", 190, "images/pacificpunch.png.png", 0],
        ["Monster Ultra Paradise", 180, "images/ultraparadise.png.png", 0],
        ["Monster Ultra Watermelon", 175, "images/ultrawatermelon.png.png", 1]
    ];

    const insertMany = db.transaction((products) => {
        for (const product of products) {
            insertProduct.run(...product);
        }
    });

    insertMany(products);

    console.log("Monster Vault products added to database!");
}
module.exports = db;