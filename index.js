const express = require("express");
const app = express();
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcrypt");

const config = require("./config/key"); //config 가져오기

//user 모델 가져오기
const { User } = require("./model/user");

//몽고Db 연결
mongoose
  .connect(config.mongoURI, { useNewUrlParser: true })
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

app.post("/api/users/login", (req, res) => {
  const user = new User(req.body);
  //find email
  user.findOne({ email: req.body.email }, (err, user) => {
    if (!user) {
      return res.json({
        loginSuccess: false,
        message: "Auth failed. Email not found.",
      });
    }
  });

  //compare password
  user.comparePassword(req.body.password, (err, isMatch) => {
    if (!isMatch) {
      return res.json({
        loginSuccess: false,
        message: "Worng password",
      });
    }
  });

  //generate token
  user.generateToken((err, user) => {
    if (err) {
      return res.status(400).send(err);
    }
    res.cookie("x_auth", user.token).status(200).json({
      loginSuccess: true,
    });
  });
});

app.listen(5000); //노드에서 5000이 기본 포트
