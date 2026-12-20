import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line
const onlyNumber = /^[0-9]+$/;

function parseDate(date) {
  if (!date) {
    return new Date();
  }

  const isNumber = onlyNumber.test(date);
  return isNumber ? new Date(Number(date)) : new Date(date);
}

app.get('/api{/:date}', (req, res) => {
  const date = req.params.date;
  const parsed = parseDate(date);
  
  const unix = parsed.getTime();
  const utc = parsed.toUTCString();
  
  if (Number.isNaN(unix)) {
    return res.json({ error: "Invalid Date" });
  }

  res.json({ unix, utc });
})
// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
