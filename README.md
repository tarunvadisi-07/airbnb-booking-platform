# Airbnb Booking Platform

A full-stack web application for listing and booking vacation rentals, built with Node.js, Express, MongoDB, and EJS templating.

## Live Demo

Explore the deployed application: https://airbnb-booking-platform.onrender.com/listings

## Features

- **User Authentication:** Sign up, login, and logout using Passport.js.
- **Listings Management:** Create, read, update, and delete listings.
- **Image Upload:** Upload listing images to Cloudinary.
- **Reviews System:** Add and delete reviews.
- **Authorization:** Only listing owners can edit or delete their listings.
- **Responsive Design:** Bootstrap-based user interface.
- **Map Integration:** Mapbox integration for location display.
- **Session Management:** Express sessions with MongoDB storage.
- **Data Validation:** Joi validation for listings and reviews.

## Tech Stack

**Backend**
- Node.js
- Express.js
- MongoDB and Mongoose
- Passport.js
- Cloudinary
- Multer

**Frontend**
- EJS
- Bootstrap 5
- Mapbox GL
- JavaScript

## Installation

### Prerequisites
- Node.js
- MongoDB Atlas account
- Cloudinary account
- Mapbox account

### Clone this repository

```bash
git clone https://github.com/tarunvadisi-07/airbnb-booking-platform.git
cd airbnb-booking-platform
```

### Install dependencies

```bash
npm install
```

### Environment variables

Create a `.env` file in the root directory:

```env
ATLASDB_URL=your_mongodb_url
SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_key
CLOUD_API_SECRET=your_cloudinary_secret
MAP_TOKEN=your_mapbox_token
```

Never upload your `.env` file to GitHub.

### Initialize sample listings

```bash
node init/index.js
```

### Run the application

```bash
npm start
```

Open `http://localhost:8080` in your browser.

## Project Structure

```text
airbnb-booking-platform/
├── controllers/
├── models/
├── routes/
├── views/
├── public/
├── init/
├── utils/
├── middleware.js
├── schema.js
├── cloudConfig.js
├── app.js
└── package.json
```

## Main Functionality

### Authentication
- User registration and login.
- Passport.js local authentication.
- MongoDB-backed sessions.

### Listings
- Create, edit, view, and delete listings.
- Upload listing images to Cloudinary.
- Owner-based authorization.

### Reviews
- Add reviews to listings.
- Delete your own reviews.
- Review authorization and validation.

### Maps
- Display listing locations using Mapbox.

## API Routes

### Listings
- `GET /listings`
- `GET /listings/:id`
- `POST /listings`
- `PUT /listings/:id`
- `DELETE /listings/:id`

### Reviews
- `POST /listings/:id/reviews`
- `DELETE /listings/:id/reviews/:reviewId`

### Users
- `GET /signup`
- `POST /signup`
- `GET /login`
- `POST /login`
- `GET /logout`

## License and Attribution

This project is based on the open-source WanderLust project originally created by [Jyot Shah](https://www.linkedin.com/in/jyotshah1/).

The original author's attribution and applicable license terms are retained in the `LICENSE` file.

## Acknowledgments

Thanks to [Shradha Khapra](https://www.linkedin.com/in/shradha-khapra/) and the [Apna College](https://www.linkedin.com/company/apna-college/) team for their educational guidance.

Thanks to the open-source communities behind Express.js, MongoDB, Passport.js, Bootstrap, Cloudinary, and Mapbox.

## Developer

**Vadisi Tarun**

GitHub: https://github.com/tarunvadisi-07

## Support

For questions or issues, please open an issue on this GitHub repository or contact tarunvadisi@gmail.com.

---

**Thank you for exploring Airbnb Booking Platform!**
