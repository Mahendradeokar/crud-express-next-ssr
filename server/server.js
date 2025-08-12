const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");

const routes = require("./routes.js");
const APIError = require("./service/error-service.js");

dotenv.config();

const whiteLabelDomains = [`http://localhost:3000`];

const corsOptions = {
  origin: whiteLabelDomains,
  optionsSuccessStatus: 200,
};

const app = express();
app.use(bodyParser.json());

app.use(cors(corsOptions));

app.use("/health", (_, res) => {
  res.send("Working");
});

app.use("/api", routes);

app.use("/", (req, res) => {
  res.status(404).send("Not Found");
});

// error middleware
app.use((err, req, res, next) => {
  if (err instanceof APIError) {
    res.status(err.status).json(err.toResponse());
    return;
  }

  throw err;
});

app.listen(process.env.PORT, () => {
  console.log("server is listing");
});
