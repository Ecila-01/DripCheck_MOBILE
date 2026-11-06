
# DripCheck

**Your wardrobe, organized. Your style, elevated.**

DripCheck is a full-stack mobile wardrobe management application that helps users digitize their clothing collection, organize their closet, and plan outfits with ease.

Originally developed as a university mobile application project, DripCheck brings together a React Native mobile experience, a RESTful backend, and a dedicated promotional website.

[**Visit Website**](https://dripcheck.lol) · [**Download APK**](https://github.com/Ecila-01/DripCheck_MOBILE/releases)

![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Latest Release](https://img.shields.io/github/v/release/Ecila-01/DripCheck_MOBILE?label=release)

---

## Overview

Managing your wardrobe shouldn't be complicated.

DripCheck provides a centralized digital closet where users can upload, organize, and manage their clothing items. With an intuitive mobile interface and cloud-based image storage, keeping track of your wardrobe becomes simple and accessible.

The project follows a monorepo architecture, integrating the mobile application, backend services, and promotional website within a single codebase.

## Features

| Feature | Description |
|---------|-------------|
| Digital Wardrobe | Upload and organize clothing items in a centralized digital closet. |
| Image Management | Crop and store clothing images using Cloudinary. |
| Clothing Categories | Categorize wardrobe items for easier browsing and organization. |
| Outfit Planning | Plan and coordinate outfits using your digital wardrobe. |
| Secure Authentication | Account verification through email-based OTP using Resend. |
| Promotional Website | Responsive landing page showcasing the application and providing download access. |

## Tech Stack

DripCheck is built with a modern JavaScript-based stack, connecting a cross-platform mobile frontend to a RESTful API and cloud services.

| Layer | Technologies |
|-------|--------------|
| Mobile | React Native, Expo, React Navigation |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Website | React, Vite, Tailwind CSS v3 |
| Image Storage | Cloudinary |
| Email Services | Resend |
| Web Deployment | Vercel |

## Project Structure

The repository is organized as a monorepo with three primary applications.

```text
DripCheck_MOBILE/
├── frontend/       # React Native / Expo mobile app
├── backend/        # Express REST API and MongoDB
└── landing-page/   # React / Vite promotional website
```

Each application maintains its own dependencies and development configuration.

## Getting Started

### Prerequisites

Before running the project locally, ensure you have:

- Node.js 18 or later
- npm
- A MongoDB instance (local or MongoDB Atlas)
- An Expo-compatible development environment
- Cloudinary and Resend credentials

### 1. Clone the Repository

```bash
git clone https://github.com/Ecila-01/DripCheck_MOBILE.git
cd DripCheck_MOBILE
```

### 2. Configure the Backend

Install the backend dependencies:

```bash
cd backend
npm install
```

Create a `.env` file and configure the required environment variables for MongoDB, Cloudinary, and Resend.

Refer to the backend configuration for the exact variable names and required values.

Start the development server:

```bash
npm run dev
```

### 3. Run the Mobile Application

Open a separate terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
npx expo start
```

Launch the application using an Expo-compatible device or emulator.

Ensure the mobile application's API configuration points to your running backend server.

### 4. Run the Landing Page

To launch the promotional website locally:

```bash
cd landing-page
npm install
npm run dev
```

Open the local development URL displayed in your terminal.

## Download

The Android application is distributed through GitHub Releases.

**[Download the Latest APK](https://github.com/Ecila-01/DripCheck_MOBILE/releases/latest)**

For more information about the application, visit the official website:

**[dripcheck.lol](https://dripcheck.lol)**

## Project Background

DripCheck began as a university mobile application project focused on making personal wardrobe management more convenient through digital tools.

The project demonstrates full-stack application development, including mobile interface design, REST API integration, database management, cloud-based media storage, and email verification.

## License

License information has not been specified for this repository.

---

<p align="center">
  <strong>DripCheck</strong><br>
  Your wardrobe, organized. Your style, elevated.
</p>
