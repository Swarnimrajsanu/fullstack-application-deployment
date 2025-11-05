import cors from "cors";
import express from "express";

const app = express()

app.use(express.json())
app.use(cors({
    origin: [
        "htpp://localhost:5173",
        "htpp://localhost:5174",
        "htpp://localhost:3000",
        // add production url

    ],
    credentials: true,
}));


//API route
app.get("/api/message", (req, res) => {
    res.json({ message: "hello from swarnim raj" });
});

const PORT = 4000
app.listen(PORT, "0.0.0.0", () => console.log(`Server is runing at http://localhost:${PORT}`), );