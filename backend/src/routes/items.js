const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authMiddleware = require('../middleware/auth');
const { getAll, getOne, create, update, destroy } = require('../controllers/itemsController');

const itemRules = [
    body('name').trim().notEmpty().withMessage('Item name is required.'),
    body('price')
        .isFloat({ min: 0 })
        .withMessage('Price must be a non-negative number.'),
];

// All routes are protected
router.use(authMiddleware);

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', itemRules, create);
router.put('/:id', itemRules, update);
router.delete('/:id', destroy);

module.exports = router;
