const path = require("path");
const express = require("express");

const app = express();
const PORT = process.env.PORT || 8080;

// Pour s'assurer que l'on peut faire des appels AJAX au serveur
app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  next();
});

app.use(express.static(path.join(__dirname, "public")));

let cpt = 0;
let allMsgs = [
  { msg: "Hello World", pseudo: "system", date: new Date().toISOString() },
  { msg: "foobar", pseudo: "system", date: new Date().toISOString() },
  {
    msg: "CentraleSupelec Forever",
    pseudo: "system",
    date: new Date().toISOString(),
  },
];

function parseInteger(value) {
  if (typeof value !== "string" || !value.match(/^-?\d+$/)) {
    return null;
  }
  return parseInt(value, 10);
}

app.get(/^\/test\/(.+)/, function (req, res) {
  res.json({ msg: req.params[0] });
});

app.get("/cpt/query", function (req, res) {
  res.json({ value: cpt });
});

app.get("/cpt/inc", function (req, res) {
  if (req.query.v === undefined) {
    cpt += 1;
    res.json({ code: 0 });
    return;
  }

  const v = parseInteger(String(req.query.v));
  if (v === null) {
    res.json({ code: -1 });
    return;
  }

  cpt += v;
  res.json({ code: 0 });
});

app.get(/^\/msg\/get\/(.+)/, function (req, res) {
  const index = parseInteger(req.params[0]);
  if (
    index === null ||
    index < 0 ||
    index >= allMsgs.length ||
    allMsgs[index] === undefined
  ) {
    res.json({ code: 0 });
    return;
  }

  const entry = allMsgs[index];
  res.json({
    code: 1,
    msg: entry.msg,
    pseudo: entry.pseudo,
    date: entry.date,
  });
});

app.get("/msg/getAll", function (req, res) {
  res.json(allMsgs);
});

app.get("/msg/nber", function (req, res) {
  res.json(allMsgs.length);
});

app.get(/^\/msg\/post\/(.+)/, function (req, res) {
  const newMsg = unescape(req.params[0]);
  const pseudo =
    typeof req.query.pseudo === "string" && req.query.pseudo.trim().length > 0
      ? req.query.pseudo.trim()
      : "anonymous";

  allMsgs.push({
    msg: newMsg,
    pseudo: pseudo,
    date: new Date().toISOString(),
  });

  res.json(allMsgs.length - 1);
});

app.get(/^\/msg\/del\/(.+)/, function (req, res) {
  const index = parseInteger(req.params[0]);
  if (
    index === null ||
    index < 0 ||
    index >= allMsgs.length ||
    allMsgs[index] === undefined
  ) {
    res.json({ code: 0 });
    return;
  }

  allMsgs.splice(index, 1);
  res.json({ code: 1 });
});

app.listen(PORT, function () {
  console.log("App listening on port " + PORT + "...");
});

app.get("/msg/nber", (req, res) => {
  res.json(allMsgs.length);
});

app.get("/msg/get/:id", (req, res) => {
  const id = asInt(req.params.id);
  if (id === null || id < 0 || id >= allMsgs.length || allMsgs[id] === null) {
    res.json({ code: 0 });
    return;
  }

  const message = allMsgs[id];
  res.json({
    code: 1,
    msg: message.msg,
    pseudo: message.pseudo,
    date: message.date,
  });
});

app.get(/^\/msg\/post\/(.+)/, (req, res) => {
  const rawMessage = req.params[0];
  const decodedMessage = unescape(rawMessage);
  const pseudo =
    typeof req.query.pseudo === "string" && req.query.pseudo.trim().length > 0
      ? req.query.pseudo.trim()
      : "anonymous";

  const entry = {
    msg: decodedMessage,
    pseudo,
    date: new Date().toISOString(),
  };
  allMsgs.push(entry);
  res.json(allMsgs.length - 1);
});

app.get("/msg/del/:id", (req, res) => {
  const id = asInt(req.params.id);
  if (id === null || id < 0 || id >= allMsgs.length || allMsgs[id] === null) {
    res.json({ code: 0 });
    return;
  }

  allMsgs.splice(id, 1);
  res.json({ code: 1 });
});

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});
