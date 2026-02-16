const { PrismaClient } = require("@prisma/client")
const prisma = new PrismaClient;

module.exports = async(req, res) => {
  try{
    await prisma.post.create({data: {memo: req.body.memo}});
    console.log("データの保存が正常に行われました。");
  } catch(error){
    console.log("データの保存にエラーが起きました。");
    console.log(error);
  }
  res.redirect("/posts");
}