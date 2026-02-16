const express = require("express");
const app = express();

//クライアントから送信されたデータを解析し、req.bodyオブジェクトとしてアクセス可能にする
app.use(express.urlencoded({extended: true}));

//テンプレートエンジンにejsを使用するよう設定
app.set("view engine", "ejs");

// publicフォルダ内のファイルを、を静的ファイルとして扱うよう設定
app.use("/public", express.static("public"));

//ルーティングの読み込み
const routers = require("./routes");
app.use(routers)

app.listen(3001, () => {
  console.log("Listening on localhost port 3001");
});