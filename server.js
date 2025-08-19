const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const app = express();
const PORT = 5000;

// CORS configuration
app.use(cors({
  origin: 'https://salon.eagleverse.tech',
  credentials: true,
}));

// Middleware
app.use(express.json());
app.use(cookieParser());

app.get('/',(req,res)=>{
    res.status(200).send("Server is Running localHost:5000")
})

// Route to set cookie
app.get('/set-cookie', (req, res) => {
res.cookie("testCookie", "helloWorld", {
  httpOnly: true,
  secure: true,
  sameSite: "None",
  path: "/",
  maxAge: 24 * 60 * 60 * 1000,
  expires: new Date(Date.now() + 24 * 60 * 60 * 1000)
});
  res.json({ message: 'Cookie set!' });
});

// Route to get cookie
app.get('/get-cookie', (req, res) => {
  const cookieValue = req.cookies['testCookie'] || null;
  console.log(cookieValue)
  res.json({ testCookie: cookieValue });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
