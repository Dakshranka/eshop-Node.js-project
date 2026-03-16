// import modules
const express = require('express');
const dotenv = require('dotenv');
const colors = require('colors');
const dbConnect = require('./config/db');
const { notFound, exceptionHandler } = require('./middleware/exception');
const cors = require('cors');


// load env vars
dotenv.config({ path: './src/config/config.env' });

// connect to database
dbConnect();

// initialize express app
const app = express();

// add middleware to parse JSON request bodies
app.use(express.json());
// enable CORS for all routes
app.use(cors());

// import routes
const categoryRoutes = require('./api/routes/category.routes');
const productRoutes = require('./api/routes/product.routes');
const authRoutes = require('./api/routes/auth.routes');
const orderRoutes = require('./api/routes/order.routes');

// use routes
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);

app.use(notFound);
app.use(exceptionHandler);

// start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running in ${process.env.NODE_ENV} mode on port ${PORT}`.yellow.bold);
});