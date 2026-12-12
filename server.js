const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;
const FRONTEND_URL = process.env.FRONTEND_URL || "https://kaleidoscopic-paletas-315742.netlify.app/";

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Accept"]
  })
);
app.use(express.json());

const lines = [
  "हेलो",
  "हाय",
  "आई एम शिव",
  "आई एम उज्ज्वल",
  "वेलकम टू माय वेबसाइट",
  "बैकएंड से डेटा आ रहा है",
  "लाइव कनेक्शन चल रहा है",
  "सर्वर तैयार है",
  "फ्रंटएंड जुड़ा है",
  "डेटा फेच हो गया",
  "पहली सीरीज पूरी",
  "दूसरी सीरीज चल रही है",
  "ऑटो मोड चालू है",
  "लगातार प्रिंट हो रहा है",
  "सिस्टम ठीक चल रहा है",
  "कोई एरर नहीं है",
  "संदेश नंबर सत्रह",
  "संदेश नंबर अठारह",
  "संदेश नंबर उन्नीस",
  "अंतिम संदेश बीस"
];

let currentIndex = 0;

app.get("/", (req, res) => {
  res.status(200).json({
    ok: true,
    service: "hello-test-backend",
    frontendOrigin: FRONTEND_URL,
    totalLines: lines.length
  });
});

app.get("/api/next-line", (req, res) => {
  const indexParam = req.query.index;
  let chosenIndex;

  if (indexParam !== undefined && indexParam !== "" && !Number.isNaN(Number(indexParam))) {
    chosenIndex = ((Number(indexParam) % lines.length) + lines.length) % lines.length;
  } else {
    chosenIndex = currentIndex % lines.length;
    currentIndex++;
  }

  const text = lines[chosenIndex];
  console.log(`[NEXT-LINE] #${chosenIndex + 1} -> ${text}`);

  res.status(200).json({
    ok: true,
    index: chosenIndex,
    number: chosenIndex + 1,
    total: lines.length,
    text
  });
});

app.use((req, res) => {
  res.status(404).json({
    ok: false,
    error: "इंटरनेट एरर"
  });
});

app.use((err, req, res, next) => {
  console.error("[SERVER-ERROR]", err);
  res.status(500).json({
    ok: false,
    error: "इंटरनेट एरर"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server listening on port ${PORT} | Frontend URL: ${FRONTEND_URL}`);
});
