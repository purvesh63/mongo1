const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/demo").then(() => {
    console.log("Connected")
}).catch(() => {
    console.log(err)
});

const bookdataSchema = new mongoose.Schema({
    bookname: String,
    authorname: String,
    price: Number,
    page: Number
});

const Book = mongoose.model("Book", bookdataSchema);
app.get("/", (req, res) => {
    res.send("home route");
});

app.get("/add", async (req, res) => {
    const bookdata = new Book({
        bookname: req.query.bookname,
        authorname: req.query.authorname,
        price: req.query.price,
        page: req.query.page
    });
    await bookdata.save();
    res.json({
        msg : "added successfully",
        data : bookdata
    });
});

app.listen(3005, () => {
    console.log("Server is running on port 3005");
});