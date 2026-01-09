## Acebook MERN Template

In this project, you are task with working on an existing application. A
significant part of the challenge will be to familiarise yourself with the
codebase you've inherited, as you work to **improve and extend** it.

### Structure

This repo contains two applications:

- A frontend React App
- A backend api server

These two applications will communicate through HTTP requests, and need to be
run separately.

### Documentation

[More documentation of the codebase and its architecture can be found here.](./DOCUMENTATION.md)
It's recommended you all read the suggested docs _after making sure the whole
setup below worked for everyone_. Then work together on a diagram describing how
the application works.

### Card wall

REPLACE THIS TEXT WITH A LINK TO YOUR CARD WALL

### Quickstart

### Install Node.js

If you haven't already, make sure you have node and NVM installed.

1. Install Node Version Manager (NVM)
   ```
   brew install nvm
   ```
   Then follow the instructions to update your `~/.zshrc`.
2. Open a new terminal
3. Install the latest version of [Node.js](https://nodejs.org/en/), (`20.5.0` at
   time of writing).
   ```
   nvm install 20
   ```

### Set up your project

1. Have one team member fork this repository
2. Rename the fork to `acebook-<team name>`
3. Every team member clone the fork to their local machine
4. Install dependencies for both the `frontend` and `api` applications:
   ```
   cd frontend
   npm install
   cd ../api
   npm install
   ```
5. Install an ESLint plugin for your editor, for example
   [ESLint for VSCode](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
6. Install MongoDB
   ```
   brew tap mongodb/brew
   brew install mongodb-community@6.0
   ```
   _Note:_ If you see a message that says
   `If you need to have mongodb-community@6.0 first in your PATH, run:`, follow
   the instruction. Restart your terminal after this.
7. Start MongoDB

   ```
   brew services start mongodb-community@6.0
   ```

### Setting up environment variables.

We need to create two `.env` files, one in the frontend and one in the api.

#### Frontend

Create a file `frontend/.env` with the following contents:

```
VITE_BACKEND_URL="http://localhost:3000"
```

#### Backend

Create a file `api/.env` with the following contents:

```
MONGODB_URL="mongodb://0.0.0.0/acebook"
NODE_ENV="development"
JWT_SECRET="secret"
```

For an explanation of these environment variables, see the documentation.

### How to run the server and use the app

1. Start the server application (in the `api` directory) in dev mode:

```
; cd api
; npm run dev
```

2. Start the front end application (in the `frontend` directory)

In a new terminal session...

```
; cd frontend
; npm run dev
```

You should now be able to open your browser and go to
`http://localhost:5173/signup` to create a new user.

Then, after signing up, you should be able to log in by going to
`http://localhost:5173/login`.

After logging in, you won't see much but you can create posts using PostMan and
they should then show up in the browser if you refresh the page.

### How to run Stripe payment system
1. In `api/.env` add the following content.

```
STRIPE_SECRET_KEY = "YOUR_STRIPE_SECRET_KEY"
```
### How to run the Stripe CLI for webhook
Since our project is currently in local development this step is a must for stripe to connect to our local webhook.

1. Open terminal and install Stripe CLI using 

```
brew install stripe/stripe-cli/stripe
```

2. Confirm stripe has been installed using the following command in terminal. It should show the version if correctly installed.

```
stripe --version
```

3. Type in following command in terminal.

```
stripe login
```

4. When the link shows up in terminal press enter. It will take you to login page in your browser. Login using your stripe account details. Follow on screen instructions.

5. Return back to terminal and type in the following command.

```
stripe listen --forward-to localhost:3000/webhooks/stripe
```

6. Copy the webhook signing secret key shown in terminal. Open `api/.env` and add the following content.

```
STRIPE_WEBHOOK_SECRET="YOUR_STRIPE_WEBHOOK_SECRET"
```

7. You have now completed the set up. For stripe to run the terminal command in step 5 must not be closed. Think of this as equivalent of npm run dev. If it is closed then just run the step 5 command again in your terminal.

### How to run email service so email confirmation is sent
1. In `api.env` put the following.

```
SMTP_HOST="smtp.gmail.com"
SMTP_USER="YOUR GMAIL ACCOUNT"
SMTP_PASS="YOUR GMAIL APP PASSWORD"
FROM_EMAIL="YOUR GMAIL ACCOUNT"
```


### How to setup Cloudinary

1. Create a Cloudinary Account

Go to https://cloudinary.com

Sign up for a free account

From the Cloudinary dashboard, locate your:

Cloud Name

API Key

API Secret

These credentials are required for image uploads.

2. Create a .env File

In the /api root directory of the project, create a file named:

.env


Add the following variables:

CLOUDINARY_CLOUD_NAME=your_cloud_name_here
CLOUDINARY_API_KEY=your_api_key_here
CLOUDINARY_API_SECRET=your_api_secret_here


⚠️ Important:
Do not commit your .env file or Cloudinary credentials to version control.

3. Update .gitignore

Ensure the .env file is ignored:

.env

4. Using Cloudinary in the Project

The backend uses these environment variables to authenticate with Cloudinary and upload images securely.

Example (Node.js):

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});


Images are uploaded via the backend, and only the resulting image URLs are stored in the database.

5. Verify Setup

After configuring Cloudinary:

npm install
npm run dev

Try uploading an image through the application.
If configured correctly, the image should upload and return a Cloudinary URL.