require('dotenv').config();

const express=require('express')
const app=express()
const PORT = process.env.PORT || 8080 
const { logger } = require('./middleware/logger')
const errorHandler = require('./middleware/errorHandler')
const cookieParser = require('cookie-parser')
const cors = require('cors')
const corsOptions = require('./config/corsOptions')
const connectDB = require('./config/dbConn');
const verifyJWT = require('./middleware/verifyJWT');
const mongoose = require('mongoose');



connectDB();

app.use(logger)

app.use(express.json())

app.use(cors(corsOptions))

app.use(cookieParser())

app.use('/register', require('./routes/register'));
app.use('/auth', require('./routes/auth'));
app.use('/refresh', require('./routes/refresh'));
app.use('/logout', require('./routes/logout'));

app.use('/products', require('./routes/api/products'));
app.use('/orders', require('./routes/api/orders'))
app.use('/users', require('./routes/api/orders'))

app.all('*', (req, res) => {
    res.status(404);
    if (req.accepts('json')) {
        res.json({ "error": "404 Not Found" });
    } else {
        res.type('txt').send("404 Not Found");
    }
});

app.use(errorHandler)


mongoose.connection.once('open', () => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});