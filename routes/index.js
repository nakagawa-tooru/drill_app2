const express = require("express");
const router = express.Router();

//サーバーサイドの処理を読み込み
const allPosts = require("../controllers/posts/allPosts");
const createGet = require("../controllers/posts/createGet");
const createPost = require("../controllers/posts/createPost");
const allAccounts = require("../controllers/accounts/allAccounts");
const createAccount = require("../controllers/accounts/createAccount");

//リクエストに対する実行処理を定義
router.get("/posts", allPosts);   //投稿一覧表示
router.get("/posts/create", createGet);  //新規投稿ページへの遷移
router.post("/posts/create", createPost);  //投稿データを保存
router.get("/accounts", allAccounts);  //アカウント一覧表示
router.get("/accounts/create", createAccount);  //アカウント作成画面への遷移

module.exports = router;