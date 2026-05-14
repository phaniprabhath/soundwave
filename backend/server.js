const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

/* middleware */
app.use(cors());
app.use(express.json());

/* STATIC FOLDER (THIS FIXES AUDIO) */
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* routes */
app.use("/api/auth", require("./routes/auth"));
app.use("/api/songs", require("./routes/songs"));
app.use("/api/playlists", require("./routes/playlists"));
app.use("/api/history", require("./routes/history"));
app.use("/api/rooms", require("./routes/rooms"));
app.use("/api/likes", require("./routes/likes"));

app.get("/", (req, res) => {
  res.send("API running...");
});

/* database */
mongoose.connect("mongodb://127.0.0.1:27017/music-app")
.then(() => console.log("MongoDB connected successfully"))
.catch(err => console.log(err));

/* server */
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});