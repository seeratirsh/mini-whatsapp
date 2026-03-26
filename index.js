const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const chat = require("./models/chat.js");
const methodOverride = require("method-override");
const ExpressError = require("./ExpressError.js");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));

main()
 .then((res) =>{
  console.log("Sucessfully connected");
 })
 .catch(err => console.log(err));

 async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
};


// let chat1 = new Chat({
//   from: "Seerat Irshad",
//   to: "Falak Noor",
//   message: "Hello Falak can you please tell me the colour of bags which aunty bought for us?",
//   created_at: new Date()
// });

// chat1.save()
// .then((result) => {
//   console.log(result);
// }).catch((err) => {
//   console.log(err);
// });

//Index route
app.get("/chats", asyncWrap (async (req, res, next) => {
    let chats = await chat.find();
   // console.log(chats);
   res.render("index.ejs", {chats});
  
}));

// New Route
app.get("/chats/new", (req, res) => {
  // throw new ExpressError(404, "Page not found");
  res.render("new.ejs");
});

// Create Route
app.post("/chats",asyncWrap (async (req, res) => {
    let {from, to, message} = req.body;
    let newChat = new chat( {
    from: from,
    to: to,
    message: message,
    created_at: new Date(),
    });
    await newChat.save();
    res.redirect("/chats");
}));

// To WRAP THE CALLLBACK THUS FUNCTION IS CREATED
function asyncWrap(fn){
  return function(req, res, next){
    fn(req, res, next).catch((err) => next(err));
  };
}

// NEW- SHOW ROUTE
app.get("/chats/:id", asyncWrap( async (req, res, next) => {
  let {id} = req.params;
  let showChat = await chat.findById(id);
  if(!showChat) {
    next (new ExpressError(404, "Chat not found :<"));
  }
  res.render("edit.ejs", {chat:showChat});
}));

// Edit Route
app.get("/chats/:id/edit", asyncWrap (async (req, res) => {
    let {id} = req.params;
    let foundchat = await chat.findById(id);
    res.render("edit.ejs", {chat: foundchat});
  
}));

// Update Route
app.put("/chats/:id", asyncWrap (async (req, res) => {
   let {id} = req.params;
   let {newMsg} = req.body;
   let updatedChat = await chat.findByIdAndUpdate(id, {message: newMsg}, 
    {runValidators: true, new: true});
    console.log(updatedChat);
    res.redirect("/chats");
  }));

// Delete Route
app.delete("/chats/:id", asyncWrap (async (req, res) => {
  let {id} = req.params;
  let deletedChat = await chat.findByIdAndDelete(id);
  console.log(deletedChat);
  res.redirect("/chats");
}));

app.get("/", (req, res) => {
    res.send("root is working.");
});

// ERROR HANDLING MIDDLEWARE
app.use((err, req, res, next) => {
  let {status = 500, message = "Some Error Occurred"} = err;
  res.status(status).send(message);
});

app.listen(8080, () => {
    console.log("Server is listening on port 8080");
  });