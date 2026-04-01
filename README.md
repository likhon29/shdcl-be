# Node.js Project Template

This is a basic Node.js project template that you can use as a plug-and-play starting point for your projects.

## Getting Started

Follow these steps to get your project up and running:

1. **Clone the Repository:** Start by cloning this repository to your local machine.

    ```sh
    git clone https://github.com/your-username/your-project.git
    cd your-project
    ```

2. **Install Dependencies:** Install the project dependencies using npm (Node Package Manager).

    ```sh
    npm install
    ```

3. **Configure Environment Variables:**  file to `.env` and update it with your configuration.

4. **Run the Application:** Start the application.

    ```sh
    npm run dev
    ```

5. **Access the App:** Open your web browser and navigate to `http://localhost:3000` (or the port specified in your `.env` file).

## Project Structure

Explain the structure of your project's directories and files.

- `app.js`: The entry point of your application.
- `routes/`: Contains the route definitions and handlers.
- `controllers/`: Contains the controller logic for different routes.
- `views/`: Contains your view templates (if using a template engine like EJS, Pug, etc.).
- `public/`: Contains your static assets (CSS, JS, images).
- `config/`: Contains configuration files and environment variables.
- `middlewares/`: Contains middleware functions.

## Dependencies

List the major dependencies your project uses.

- [Express](https://expressjs.com/): Fast, unopinionated, minimalist web framework for Node.js.
- [dotenv](https://github.com/motdotla/dotenv): Loads environment variables from a .env file.
- ...

## Contributing

Explain how others can contribute to your project if it's open-source.

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Open a pull request.

## License

This project is licensed under the [MIT License](LICENSE).

## Deploy To Vercel

This project is configured to run on Vercel Serverless Functions.

### 1. Push your project to GitHub

Make sure your latest code (including `api/index.js` and `vercel.json`) is pushed.

### 2. Import project in Vercel

1. Open Vercel dashboard.
2. Click **Add New Project**.
3. Import this repository.
4. Keep framework preset as **Other**.

### 3. Add environment variables in Vercel

Set all values from your local `.env` in Vercel Project Settings > Environment Variables.

Required variables include:

- `MONGODB_URL`
- `JWT_SECRET`
- `JWT_ACCESS_EXPIRATION_MINUTES`
- `OTP_EXPIRATION_HOURS`

Also add any other keys used by your app (AWS, mail, etc.).

### 4. Deploy

Click **Deploy** in Vercel.

After deployment, your existing API path format remains the same:

- `/api/v1/...`
