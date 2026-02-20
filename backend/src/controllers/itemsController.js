const { validationResult } = require('express-validator');
const Item = require('../models/Item');

const getAll = async (req, res) => {
    try {
        const items = await Item.findAll();
        return res.status(200).json({ items });
    } catch (err) {
        console.error('Get items error:', err);
        return res.status(500).json({ message: 'Server error.' });
    }
};

const getOne = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);
        if (!item) {
            return res.status(404).json({ message: 'Item not found.' });
        }
        return res.status(200).json({ item });
    } catch (err) {
        console.error('Get item error:', err);
        return res.status(500).json({ message: 'Server error.' });
    }
};

const create = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { name, description, price } = req.body;

    try {
        const item = await Item.create({ name, description, price });
        return res.status(201).json({ message: 'Item created successfully.', item });
    } catch (err) {
        console.error('Create item error:', err);
        return res.status(500).json({ message: 'Server error.' });
    }
};

const update = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const existing = await Item.findById(req.params.id);
        if (!existing) {
            return res.status(404).json({ message: 'Item not found.' });
        }

        const { name, description, price } = req.body;
        const item = await Item.update(req.params.id, { name, description, price });
        return res.status(200).json({ message: 'Item updated successfully.', item });
    } catch (err) {
        console.error('Update item error:', err);
        return res.status(500).json({ message: 'Server error.' });
    }
};

const destroy = async (req, res) => {
    try {
        const existing = await Item.findById(req.params.id);
        if (!existing) {
            return res.status(404).json({ message: 'Item not found.' });
        }

        await Item.delete(req.params.id);
        return res.status(200).json({ message: 'Item deleted successfully.' });
    } catch (err) {
        console.error('Delete item error:', err);
        return res.status(500).json({ message: 'Server error.' });
    }
};

module.exports = { getAll, getOne, create, update, destroy };
