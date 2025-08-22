const express = require("express");
const app = express();
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");

//user 모델 가져오기
const { User } = require("./model/user");

//몽고Db 연결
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

//user 등록
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());

app.post("/api/users/register", (req, res) => {
  const user = new User(req.body);

  user
    .save()
    .then(() =>
      res.status(200).json({
        success: true,
      })
    )
    .catch((err) =>
      res.json({
        success: false,
        err,
      })
    );
});

app.listen(5000); //노드에서 5000이 기본 포트
