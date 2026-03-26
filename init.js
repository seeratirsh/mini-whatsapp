const mongoose = require("mongoose");
const chat = require("./models/chat.js");

main()
 .then((res) =>{
  console.log("Sucessfully connected");
 })
 .catch(err => console.log(err));

 async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
 };

 let allChats = [ 
    {
         from: "Falak",
         to: "Seerat",
         message: "You know aunty has bought beautiful bags for us.",
         created_at: new Date()
    },
    {
         from: "Seerat",
         to: "Abu",
         message: "Can you help me with m resume?",
         created_at: new Date()
    },
    {
         from: "Sidra",
         to: "Huzaifa",
         message: "Can I play with your toys?",
         created_at: new Date()
    },
    {
         from: "Saad",
         to: "Rauman",
         message: "Let's play football bro!",
         created_at: new Date()
    },
    {
         from: "Seerat",
         to: "Shaiqa",
         message: "You are such a genzzzz",
         created_at: new Date()
    },
    {
         from: "Falak",
         to: "Shaiqa",
         message: "Hey api, I will tell you something duh..",
         created_at: new Date()
    },
    {
         from: "Sarah",
         to: "Seerat",
         message: "Api we have same birth dates, I'm super excited :>",
         created_at: new Date()
    },
    {
         from: "Falak",
         to: "Maaz",
         message: "Brother Maaz, let's go out tommorow",
         created_at: new Date()
    },
    {
         from: "Maaz",
         to: "Huzaifa",
         message: "Can you teach me how to read novels?",
         created_at: new Date()
    },
    {
         from: "Zain",
         to: "Maaz",
         message: "Hello Maaz bhaijan, I am going to saudi",
         created_at: new Date()
    },
    {
         from: "Sarah",
         to: "Falak",
         message: "My birthday is on 10th May!!!!!",
         created_at: new Date()
    },
    {
         from: "Shaiqa",
         to: "Seerat",
         message: "When are you coming?",
         created_at: new Date()
    },

    ];

    chat.insertMany(allChats);