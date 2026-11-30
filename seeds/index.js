//self contained file to connect to mongoose and usethe model built by mongoose
if(process.env.NODE_ENV !== "production"){
    require('dotenv').config()
}

const dbUrl = process.env.DB_URL

const mongoose = require("mongoose");
const cities = require("./cities.js");
const { places, descriptors } = require("./seedHelpers.js");
const Campground = require("../models/campground.js");

mongoose
  .connect(dbUrl)
  .then(() => console.log("DB Connected"))
  .catch((err) => console.log("error", err));

const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error"));
db.once("open", () => {
  console.log("Database connected");
});

const sample = (array) => array[Math.floor(Math.random() * array.length)];
const seedDb = async () => {
  await Campground.deleteMany({});
  for (let i = 0; i < 50; i++) {
    const random1000 = Math.floor(Math.random() * 1000);
    const price = Math.floor(Math.random() * 20) + 10;
    const camp = new Campground({
      author: "6b0dd10981a7bc78aa2faeea",
      location: `${cities[random1000].city}, ${cities[random1000].state}`,
      geometry: {
                type: "Point",
                coordinates: [
                    cities[random1000].longitude,
                    cities[random1000].latitude,
                ]
            },
      title: `${sample(descriptors)} ${sample(places)}`,
      images: [
        {
          url: "https://res.cloudinary.com/dsrfwly2x/image/upload/v1794655639/YelpCamp/exzbkbxhzmqaweehymxw.jpg",
          filename: "YelpCamp/exzbkbxhzmqaweehymxw",
        },
        {
          url: "https://res.cloudinary.com/dsrfwly2x/image/upload/v1794655639/YelpCamp/fmu1wbffuffno7t1s7ep.jpg",
          filename: "YelpCamp/fmu1wbffuffno7t1s7ep",
        },
        {
          url: "https://res.cloudinary.com/dsrfwly2x/image/upload/v1794655639/YelpCamp/ihrwvcdwxmur3uqf5xvj.jpg",
          filename: "YelpCamp/ihrwvcdwxmur3uqf5xvj",
        },
      ],
      description: "lorem epsum asdbfjaf asfsdinfo fy jsajsnand fjfhuhueiwq",
      price,
    });
    await camp.save();
  }
};

seedDb().then(() => {
  mongoose.connection.close();
});
