const { nanoid } = require("nanoid");
const URL = require('../models/url')

async function handleGenerateNewShortURL(req,res){
    
    const ID = nanoid(8);
    const body=req.body;
    if(!body.url) return res.status(400).json({error:'url is required'})

    await URL.create({
        shortID: ID,
        redirectUrl:body.url,
        visited : [],
    })

    return res.json({ id: ID })
}

async function handleanalytics(req,res){
    const shortID = req.params.shortID;
    const result = await URL.findOne({shortID})
    return res.json({totalClicks: result.visited.length,
        analytics:result.visitHistory,
    })
}

module.exports={
    handleGenerateNewShortURL,
    handleanalytics
}