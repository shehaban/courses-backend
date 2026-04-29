import express from "express";
import coursesRouter from './routes/courses.route.js'
import usersRouter from './routes/users.route.js'
import { mongoose } from "mongoose";
import dotenv from 'dotenv'
import httpStatusText from "./utils/httpStatusText.js";
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from "url"
import multer from "multer";


dotenv.config()
// i can add the db name at last of url rather than write it in code to connect on it
// const url = "mongodb+srv://shehaban:nodejs_123@learn-mongo-db.yhcuzre.mongodb.net/nodeJs"
const url = process.env.MONGO_URL

mongoose.connect(url).then(() => {
  console.log("mongodb server started.");

})

const app = express();
app.use(express.json());

// to make the two origins of my backend localhost and frontend localhost to contact with us without cors problems
app.use(cors())

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// using join to handle the / or \ in windown and linux 
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// const PORT = 5000;

app.use('/api/courses', coursesRouter)
app.use('/api/users', usersRouter)

// for the false api like /coursessss || /courseszsdhf -> this is the middleware error handler 
app.use((req, res) => {
  return res.status(404).json({ status: httpStatusText.ERROR, message: 'this resource is not available' })
})

app.use((error, req, res, next) => {
  return res.status(error.statusCode || 500).json({ status: httpStatusText.ERROR, error: error.message })
})


app.listen(process.env.PORT, () => {
  console.log("listening on PORT 5001");
});
