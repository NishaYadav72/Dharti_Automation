import mongoose from "mongoose";
import app from "./app.js";

mongoose.connect("mongodb://127.0.0.1:27017/dharti");

app.listen(8000, () => {
  console.log("Server running on 8000");
});
