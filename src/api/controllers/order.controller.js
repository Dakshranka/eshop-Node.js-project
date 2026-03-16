const Order = require('../models/order.model');
const Product = require('../models/product.model');

exports.submitOrder = async (req, res, next) => {
	const{items,shippingAddress}=req.body;
    if(!req.user){
        return res.status(401).json({
            error:true,
            message:'Authentication required',
        });
    }
    let totalPrice=0;
    const orderItems=[];
    for(const item of items){
        const product=await Product.findById(item.product);
        if(!product){
            return res.status(404).json({
                error:true,
                message:`Product with id ${item.product} not found`,
            });
        }
        if(product.stock<item.quantity){
            return res.status(400).json({
                error:true,
                message:`Insufficient stock for product ${product.name}`,
            });
        }
        
        const itemTotal=product.price*item.quantity;
        totalPrice+=itemTotal;
        orderItems.push({
            product:product._id,
            quantity:item.quantity,
            price:product.price,
        });
        product.stock-=item.quantity;
        await product.save();
    }
    const order=await Order.create({
        user:req.user._id,
        items:orderItems,
        shippingAddress,
        totalAmount:totalPrice,
    });
    res.status(201).json({
        error:false,
        message:'Order submitted successfully',
        data:order,
    });

};

exports.getUserOrders = async (req, res, next) => {
	try {
		const orders = await Order.find({ user: req.user._id })
			.populate('items.product', 'name price image')
			.sort({ createdAt: -1 });

		res.status(200).json({
			error: false,
			message: 'Orders retrieved successfully',
			count: orders.length,
			data: orders,
		});
	} catch (error) {
		next(error);
	}
};

exports.getOrderDetails = async (req, res, next) => {
	try {
		const order = await Order.findById(req.params.id)
			.populate('items.product', 'name price image')
			.populate('user', 'name email role');

		if (!order) {
			return res.status(404).json({
				error: true,
				message: 'Order not found',
			});
		}

		const isOwner = order.user._id.toString() === req.user._id.toString();
		const isAdmin = req.user.role === 'admin';

		if (!isOwner && !isAdmin) {
			return res.status(403).json({
				error: true,
				message: 'Forbidden: insufficient permissions',
			});
		}

		res.status(200).json({
			error: false,
			message: 'Order details retrieved successfully',
			data: order,
		});
	} catch (error) {
		next(error);
	}
};