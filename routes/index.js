const express = require("express");
const router = express.Router();

//サーバーサイドの処理を読み込み
const allPosts = require("../controllers/posts/allPosts");
const createGet = require("../controllers/posts/createGet");
const createPost = require("../controllers/posts/createPost");
const allAccounts = require("../controllers/accounts/allAccounts");

//リクエストに対する実行処理を定義
router.get("/posts", allPosts);   //投稿一覧表示
router.get("/posts/create", createGet);  //新規投稿ページへの遷移
router.post("/posts/create", createPost);  //投稿データを保存
router.get("/accounts", allAccounts);  //アカウント一覧表示

module.exports = router;