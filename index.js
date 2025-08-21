const express = require("express");
const app = express();

//몽고Db 연결
const mongoose = require("mongoose");
mongoose
  .connect(
    "mongodb+srv://arkim:rladkfma1234@react-blog.lxaspvq.mongodb.net/?retryWrites=true&w=majority&appName=React-blog",
    { useNewUrlParser: true }
  )
  .then(() => console.log("DB Connected"))
  .catch((err) => console.error(err));

//라우팅
app.get("/", (req, res) => {
  res.send("hello world");
});

//몽고Db 연결

app.listen(5000); //노드에서 5000이 기본 포트
