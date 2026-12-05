// Starting point of the backend server
import "dotenv/config";
import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
import errorHandler from "./middleware/error.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" })); // big enough for event photos

// All API urls start with /api
app.use("/api", routes);

app.use(errorHandler);

const port = process.env.PORT || 4000;
app.listen(port, () => console.log("Server running on port " + port));
