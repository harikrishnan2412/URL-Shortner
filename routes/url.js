const express = require('express');
const router = express.Router();
const {handleGenerateNewShortURL,handleanalytics } = require('../controllers/url')

router.post("/", handleGenerateNewShortURL)
router.get("/analytics/:shortID",handleanalytics)

module.exports  = router; 
