const axios = require('axios');

const getNFTsForAddress = async (req, res) => {
  const { walletAddress } = req.params;

  try {
    const response = await axios.get(
      `https://eth-mainnet.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}/getNFTs`,
      {
        params: {
          owner: walletAddress
        }
      }
    );

    res.json(response.data.ownedNfts);
  } catch (error) {
    console.error('Error fetching NFTs:', error.message);
    res.status(500).json({ error: 'Failed to fetch NFTs' });
  }
};

module.exports = { getNFTsForAddress };
