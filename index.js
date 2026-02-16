const express = require("express");
const app = express();

//テンプレートエンジンにejsを使用するよう設定
app.set("view engine", "ejs");

//ルーティングの読み込み
const routers = require("./routes");
app.use(routers)

app.listen(3001, () => {
  console.log("Listening on localhost port 3001");
});