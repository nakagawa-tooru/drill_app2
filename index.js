const express = require("express");
const app = express();

//クライアントから送信されたデータを解析し、req.bodyオブジェクトとしてアクセス可能にする
app.use(express.urlencoded({extended: true}));

//テンプレートエンジンにejsを使用するよう設定
app.set("view engine", "ejs");

//ルーティングの読み込み
const routers = require("./routes");
app.use(routers)

app.listen(3001, () => {
  console.log("Listening on localhost port 3001");
});