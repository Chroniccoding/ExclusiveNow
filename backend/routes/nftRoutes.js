const express = require('express');
const router = express.Router();
const { getNFTsForAddress } = require('../controllers/nftController');

router.get('/:walletAddress', getNFTsForAddress);

module.exports = router;
