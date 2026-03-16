const mongoose = require('mongoose');
const CategorySchema = require('./category.model').schema;
const productSchema = new mongoose.Schema({
	name: {
		type: String,
		required: true,
		trim: true,
	},
	description: {
		type: String,
	},
	image: {
		type: String,
		default: 'https://via.placeholder.com/150',
		required: true,
	},
	price: {
		type: Number,
		required: true,
		min: 0,
	},
	stock: {
		type: Number,
		required: true,
		min: [0, 'Stock cannot be negative'],
		default: 0,
	},
	category: {
		type:CategorySchema,
        required:true
	},
});

module.exports = mongoose.model('Product', productSchema);
