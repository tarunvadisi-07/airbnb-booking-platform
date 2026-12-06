
require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const db_url = process.env.ATLASDB_URL;
const ownerId = "6b156aef567092718d3edf86";

async function main() {
    await mongoose.connect(db_url);
    console.log("Connected to DB");

    const listings = initData.map((obj) => ({
        ...obj,
        owner: ownerId
    }));

    const existingListings = await Listing.countDocuments();

    if (existingListings === 0) {
        await Listing.insertMany(listings);
        console.log("Sample listings added successfully!");
    } else {
        console.log("Listings already exist. Skipping initialization.");
    }
}

main()
    .catch((err) => console.log(err))
    .finally(async () => {
        await mongoose.connection.close();
    });
