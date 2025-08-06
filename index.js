const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 5000;

app.use(express.json());

// GET /getProducts
app.get('/getProducts', (req, res) => {
    fs.readFile('./products.json', 'utf8', (err, data) => {
        if (err) return res.status(500).send('Error reading file');
        const products = JSON.parse(data);
        res.json(products);
    });
});
// GET /getProducts/:productId

app.get('/getProducts/:productId', (req, res) => {
    const productId = Number(req.params.productId);

    fs.readFile('./products.json', 'utf8', (err, data) => {
        if (err) return res.status(500).send('Error reading data file');

        const products = JSON.parse(data);
        const product = products.find((p) => p.productId === productId);

        if (product) {
            res.json({ success: true, data: product, message: 'Product found successfully' });
        } else {
            res.status(404).json({ success: false, message: 'Product not found' });
        }
    });
});



// POST /addProduct
app.post('/addProduct', (req, res) => {
    const newProduct = req.body;

    fs.readFile('./products.json', 'utf8', (err, data) => {
        if (err) return res.status(500).send('Error reading file');

        let products = JSON.parse(data);
        products.push(newProduct);

        fs.writeFile('./products.json', JSON.stringify(products, null, 2), (err) => {
            if (err) return res.status(500).send('Error writing file');
            res.send('Product added successfully');
        });
    });
});

// DELETE /deleteProduct
app.delete('/deleteProduct', (req, res) => {
    const productId = Number(req.body.productId); // Ensure it's a number

    fs.readFile('./products.json', 'utf8', (err, data) => {
        if (err) return res.status(500).send('Error reading file');

        let products = JSON.parse(data);

        // Check if product exists
        const exists = products.some(p => p.productId === productId);
        if (!exists) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }

        const filteredProducts = products.filter(p => p.productId !== productId);

        fs.writeFile('./products.json', JSON.stringify(filteredProducts, null, 2), (err) => {
            if (err) return res.status(500).send('Error writing file');
            res.send(`Product with productId ${productId} deleted successfully`);
        });
    });
});


// PUT /updateProduct
app.put('/updateProduct', (req, res) => {
    const { productId } = req.body;

    fs.readFile('./products.json', 'utf8', (err, data) => {
        if (err) return res.status(500).send('Error reading file');

        let products = JSON.parse(data);
        const productIndex = products.findIndex(p => p.productId === productId);

        if (productIndex === -1) {
            return res.status(404).send('Product not found');
        }

        // Update description
        products[productIndex].description = "Preferred by Both Vegetarians and Non Vegetarians";

        fs.writeFile('./products.json', JSON.stringify(products, null, 2), (err) => {
            if (err) return res.status(500).send('Error writing file');
            res.send('Product updated successfully');
        });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
