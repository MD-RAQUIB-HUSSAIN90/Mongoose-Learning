const mongoose = require("mongoose");

main()
  .then((res) => {
    console.log("Connection successful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});

const User = mongoose.model("User", userSchema);

User.findById({ _id: "6b13cb5379ea6d315621aa7e" })
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });

// User.find({age:{$gt:25}})
//   .then((res) => {
//     console.log(res[0].age);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// const user1 = new User({
//   name: "John Doe",
//   email: "jhn123@gmail.in",
//   age: 25,
// });
// const user2 = new User({
//   name: "Jane Smith",
//   email: "jane.smith@gmail.com",
//   age: 30,
// });

// user1.save();
// user2
//   .save()
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// User.insertMany([
//   { name: "Alice Johnson", email: "alice.johnson@gmail.com", age: 28 },
//   { name: "Alice border", email: "alice.border@gmail.com", age: 30 },
// ])
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });
