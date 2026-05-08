// Importojme dependencies
const express = require('express');
const {errorHandler}= require('./middlewares/errorMiddleware');
const dotenv = require('dotenv').config();
const connectDB = require('./connect/database');



const port = process.env.PORT || 8000;

connectDB();
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//Routes
app.use('/api/tasks', require('./routes/taskRoutes'))

//Middlewares
app.use(errorHandler);

// Inicializojme pritesin e requesteve
app.listen(port, () => console.log(`Server is running on port ${port}`))

