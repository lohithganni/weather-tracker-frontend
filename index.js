import express from 'express';
import dotenv from 'dotenv';
import axios from 'axios';
const app = express();
const PORT = process.env.PORT || 8000;
dotenv.config();

app.get('/locations:location', async(req,res)=>{
    try{
        const location = req.params.location;
        if(!location){
            return res.status(400).json({error: 'Location Parameter is required'});
        }
        const response = await axios.get(
            `${process.env.WEATHER_API_BASE}/forecast.json?key=${process.env.WEATHER_API_KEY}&q=${location}&days=7&aqi=yes`,
            {
                timeout: 10000, // 10 second timeout
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
        res.status(200).json(response);
    }catch(error){
        
    }
})

app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`);
})