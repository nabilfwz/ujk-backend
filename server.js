const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const siswaRoutes = require("./routes/siswaRoute.js");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use("/api/siswa", siswaRoutes);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
