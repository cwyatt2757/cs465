# Travlr Getaways Full Stack Web Application

## Overview

Travlr Getaways is a full stack travel booking web application built using the MEAN stack (MongoDB, Express, Angular, and Node.js). The application includes a public customer-facing website that displays available travel packages and an administrator single-page application (SPA) used to securely manage trip information through full CRUD functionality. The administrator interface uses JSON Web Token (JWT) authentication to protect administrative endpoints and ensure only authorized users can modify trip data.

## Technologies Used

* MongoDB
* Express.js
* Angular
* Node.js
* Mongoose
* Bootstrap
* Handlebars (HBS)
* TypeScript
* JSON Web Tokens (JWT)
* Postman

## Features

### Customer Website

* Browse available travel packages
* Dynamic trip rendering using Handlebars templates
* Responsive Bootstrap interface

### Administrator SPA

* Secure administrator login
* View all trips
* Create new trips
* Edit existing trips
* Delete trips
* JWT-protected API endpoints

## API Endpoints

* GET `/api/trips`
* GET `/api/trips/:tripCode`
* POST `/api/trips`
* PUT `/api/trips/:tripCode`
* DELETE `/api/trips/:tripCode`
* POST `/api/register`
* POST `/api/login`

## Testing

The application was tested using Postman to verify REST API endpoints and authentication. CRUD functionality was also tested through the Angular administrator interface to ensure successful communication between the frontend, Express API, and MongoDB database.

## Author

Chandler Wyatt

Southern New Hampshire University

CS 465 Full Stack Development
