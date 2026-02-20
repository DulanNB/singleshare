const db = require('../config/db');

class Item {
    static async findAll() {
        const [rows] = await db.query('SELECT * FROM items ORDER BY created_at DESC');
        return rows;
    }

    static async findById(id) {
        const [rows] = await db.query('SELECT * FROM items WHERE id = ?', [id]);
        return rows[0] || null;
    }

    static async create({ name, description, price }) {
        const [result] = await db.query(
            'INSERT INTO items (name, description, price) VALUES (?, ?, ?)',
            [name, description || null, price]
        );
        return Item.findById(result.insertId);
    }

    static async update(id, { name, description, price }) {
        await db.query(
            'UPDATE items SET name = ?, description = ?, price = ? WHERE id = ?',
            [name, description || null, price, id]
        );
        return Item.findById(id);
    }

    static async delete(id) {
        const [result] = await db.query('DELETE FROM items WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = Item;
