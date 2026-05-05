const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/convert', async (req, res) => {
    const { url } = req.body;

    if (!url) {
        return res.status(400).json({
            error: 'Thiếu URL'
        });
    }

    // Demo affiliate link
    // Sau này bạn có thể thay bằng API Shopee Affiliate thật

    const affiliateLink = `${url}?sub_id=vankhanh_affiliate`;

    res.json({
        original: url,
        affiliateLink
    });
});

app.listen(3000, () => {
    console.log('Server chạy tại http://localhost:3000');
});
