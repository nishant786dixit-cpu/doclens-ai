const express = require("express");
const cors = require("cors");
const multer = require("multer");

const app = express();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`)
    }
});

const upload = multer({ storage });

app.use(cors());
app.use(express.json());

const PORT = 5000;

app.get("/", (req, res) => {
    res.send("DocLens AI Backend Running 🚀")
});

app.post("/upload", upload.single("document"), (req, res) => {
    res.json({
        success: true,
        message: "Document uploaded successfully!",
        file: req.file,
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

















