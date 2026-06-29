const express = require("express");
const app = express();
const cors = require("cors");
const morgan = require("morgan");

const unspecifiedRouteHandler = require("./routes/unspecifiedRouteHandler");
const { finalErrorHandler } = require("./errorHandler/apiErrorHandler");
const adminRoutes = require('./routes/adminRoutes');
const userRoutes = require("./routes/userRoutes");
// const locationRoutes = require("./routes/locationRoutes");

app.use(cors('*'));
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// app.use("/sw/image", express.static("public/images"));

app.use('/sw/api/admin', adminRoutes);
app.use("/sw/api/user", userRoutes);
// app.use("/sw/api/location", locationRoutes);

app.get("/sw/api/test", (req, res) =>
  res.status(200).json({ message: "sw test api" }),
);

app.use(unspecifiedRouteHandler);
app.use(finalErrorHandler);

module.exports = app;
