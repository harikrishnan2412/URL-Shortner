const express = require("express");
const urlRoute = require('./routes/url');
const {connecttoMongoDB} = require('./connect')
const URL = require ('./models/url')

const app = express();
const PORT = 8001;
app.use(express.json() )
app.use("/url", urlRoute )
app.get ('/:shortID', async(req,res)=>{
    const shortID = req.params.shortID;
    const entry = await URL.findOneAndUpdate({
        shortID
    },{
        $push:{
        visited:{
            timestamp : Date.now()
        }
    }}
    );
    res.redirect(entry.redirectUrl );
})
connecttoMongoDB('mongodb://127.0.0.1:27017/short-url').then(() => console.log('Mongodb Connected'))

app.listen(PORT, ()=>console.log(`Server started at PORT ${PORT}`));
