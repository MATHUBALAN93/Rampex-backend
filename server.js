const express = require('express');
const app = express();
const port = 3000;
const dotenv = require('dotenv');
dotenv.config();  
const mongoose = require('mongoose')
app.use(express.json());
mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log('Connected to MongoDB successfully');
}).catch((err) => {
    console.log('Error connecting to MongoDB', err);
});
app.use('/api/auth',require('./routes/authRoutes'));
app.get('/api', (req, res) => {
    res.send('Hello World!');
});
app.post('/api',(req,res)=>{
    res.json({
        data : req.body,
        message: 'Data received successfully',
        receivedData: req.body
       
    });
});

app.listen(3000, () => {

    console.log(`Server is running on 3000`);
});
