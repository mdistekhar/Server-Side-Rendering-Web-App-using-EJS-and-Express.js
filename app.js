const express = require('express');
const app = express();
const path = require('path');
const userModel = require('./models/user');


app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public'))); // Correct path usage




app.get('/', (req, res) => {
    res.render('front');
});
app.get('/home', (req, res) => {
    res.render('home');
});
app.get('/read', async (req, res) => {
    const users = await userModel.find();
    res.render('read', { users });
});

app.post('/create', async (req, res) => {
    let { name, email, image } = req.body;

    try {
        let createdUser = await userModel.create({
            name,
            email,
            image
        });
        res.redirect('/read'); // Redirect to a valid route, like '/read'
    } catch (err) {
        res.status(500).send("Error creating user: " + err.message);
    }
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
