const express=require("express"); 
const cors=require("cors"); 
const dotenv=require("dotenv"); 
const uploadRoute=require("./uploadpdf.js");

dotenv.config();

const app = express();

const port=process.env.PORT || 3001;
app.use(cors());
app.use(express.json());
app.use("/api/pdf",uploadRoute);

app.get("/", (req, res) => {
  res.send("Backend Running");
});

app.listen(port, () => {
  console.log("Server running on port",port);
});