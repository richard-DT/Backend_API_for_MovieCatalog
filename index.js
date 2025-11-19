const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require('dotenv').config();

const port = 4000;

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(cors());

//MongoDB database
mongoose.connect("mongodb+srv://admin:admin1234@rchrddb.einck6c.mongodb.net/movie-catalog-api?retryWrites=true&w=majority&appName=rchrdDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true
});


mongoose.connection.once('open', () => console.log('Now connected to MongoDB Atlas.'));

//Routes Middleware
const movieRoutes = require("./routes/movie");
const userRoutes = require("./routes/user");

app.use("/movies", movieRoutes);
app.use("/users", userRoutes);

const { errorHandler } = require("./middleware/auth");
app.use(errorHandler);

if(require.main === module){
    app.listen(process.env.PORT || port, () => {
        console.log(`API is now online on port ${ process.env.PORT || port }`)
    });
}

module.exports = {app,mongoose};