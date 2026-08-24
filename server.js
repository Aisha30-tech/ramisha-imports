const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(__dirname));

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, 'images');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir);
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

let products = [];

// Route to add a product
app.post('/api/products', upload.single('productImage'), (req, res) => {
    try {
        const { name, price, color, size, description } = req.body;
        const imagePath = req.file ? '/images/' + req.file.filename : '';

        const newProduct = {
            id: Date.now().toString(), // Use string ID for easy matching
            name: name,
            price: price,
            color: color,
            size: size,
            description: description,
            image: imagePath
        };

        products.push(newProduct);
        res.redirect('/index.html');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error uploading product.');
    }
});

// Route to get all products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Route to delete a product by ID
app.delete('/api/products/:id', (req, res) => {
    const productId = req.params.id;
    const productIndex = products.findIndex(p => p.id === productId);

    if (productIndex !== -1) {
        // Optional: remove the image file from the folder too
        const imagePath = path.join(__dirname, products[productIndex].image);
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

        products.splice(productIndex, 1);
        res.json({ success: true, message: 'Product deleted' });
    } else {
        res.status(404).json({ success: false, message: 'Product not found' });
    }
});

app.listen(PORT, () => {
    console.log('Server is running at http://localhost:3000');
}); 