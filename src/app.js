const express = require("express");
const cors = require("cors");
const config = require("./config");
const ensureAuth = require("./helpers/auth");

// RM API services for routing
const propertiesRouter = require("../routes/properties")

const app = express();

app.use(express.json());

app.options('*',cors());

// Serve frontend static files
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Expose /login before the auth middleware so a user can authenticate
app.use("/login", require("./routes/login"));

// Protect all other routes
app.use("/", ensureAuth);

// Routes for backend
app.use("/properties", propertiesRouter);


app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.response?.status || 500;
  res.status(status).json({ error: err.message });
});

app.listen(config.port, () => {
  console.log("RentManager API proxy listening on http://localhost:${config.port}");
});

module.exports = app;
