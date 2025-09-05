const express = require('express');
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

const router = express.Router();

router.route('/')
  .post(createProduct)
  .get(getProducts);

router.route('/:id')
  .get(getProductById)
  .put(updateProduct)
  .delete(deleteProduct);

module.exports = router;


const validate = require('../middleware/validate');
const productSchema = require('../utils/productValidator');

router.post('/', validate(productSchema), createProduct);
router.put('/:id', validate(productSchema), updateProduct);
