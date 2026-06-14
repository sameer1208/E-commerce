import express, { urlencoded } from "express";
import mongoose from "mongoose";
import bodyParser from "express";
import userRouter from "./Routes/user.js";
import productRouter from "./Routes/product.js";
import cartRouter from "./Routes/cart.js";
import addressRouter from "./Routes/address.js"
import cors from 'cors'

const app = express();
app.use(urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(cors({
  origin:true,
  methods:["GET","POST","PUT","DELETE"],
  credentials:true
}))

// user Router
app.use("/api/user", userRouter);

// product Router
app.use("/api/product", productRouter);

// cart Router
app.use("/api/cart", cartRouter);

// address Router
app.use("/api/address",addressRouter)

const port = 1000;

mongoose
  .connect(
    "mongodb+srv://nikhilkashyap9264_db_user:RUHu7k8Vz1tOq9zl@cluster0.z99jbrp.mongodb.net/",
    { dbName: "MERN_E_COMMERCE" }
  )
  .then(() => console.log("MongoDB connected successfully"))
  .catch((error) => console.log(error));

app.listen(port, () => {
  console.log(`the server is running on port ${port}`);
});
