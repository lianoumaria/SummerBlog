import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
const today = new Date();
const thisYear = today.getFullYear();
const thisDay = today.getDate();
const thisMonth = today.getMonth();
const thisDate = `${thisDay}/${thisMonth+1}/${thisYear}`;
let fullName = "";

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

function PostObject(author, title, date, text, id) {
  this.author = author;
  this.title = title;
  this.date = date;
  this.text = text;
  this.id = id;
}

app.get("/", (req, res) => {
  res.render("intro.ejs");
})

app.post("/login", (req, res) => {
  console.log(thisDate);
  fullName = req.body["fName"] + " " + req.body["lName"];
  res.render("index.ejs",{
    username: fullName,
    year: thisYear
  });
});

app.get("/read", (req, res) => {
  const dataArray = [];
  for (var i=0; i<authors.length; i++){
    dataArray.push({
      author: authors[i],
      title: titles[i],
      date: dates[i],
      text: texts[i]
    });
  }
  res.render("read.ejs", {
    username: fullName,
    year: thisYear,
    arrayOfBlogs: dataArray 
  });
});

app.get("/write", (req, res) => {
  res.render("write.ejs", {
    username: fullName,
    year: thisYear
  });
})

app.post("/add", (req, res) => {
  authors.push(fullName);
  dates.push(thisDate);
  titles.push(req.body["title"]);
  texts.push(req.body["story"]);
  res.render("write.ejs", {
    username: fullName,
    year: thisYear,
    added: true
  });
});

app.get("/edit", (req, res) => {
  const myPosts = [];
  for (var i=0; i<authors.length; i++) {
    if (authors[i]===fullName) {
      myPosts.push(new PostObject(authors[i],titles[i],dates[i],texts[i], i));
    }
  }
  res.render("edit.ejs",{
    username: fullName,
    year: thisYear,
    postList: myPosts
  });
})

app.post("/edit/:id", (req, res) => {
  const id = req.params.id;
  dates[id] = thisDate;
  titles[id] = req.body["title"];
  texts[id] = req.body["story"];
  res.render("edit.ejs", {
    username: fullName,
    year: thisYear,
    postList: [],
    edited: true
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});


let authors = [
  "Maria Lianou",
  "Georgia Papadopoulou",
  "Fotis Gregoropoulos"
];
let dates = [
  "23/12/2025", 
  "25/4/2026",
  "13/5/2026"
];
let titles = [
  "Trip to Paros",
  "Naxos has the prettiest villages",
  "History in Spetses is amazing"
]
let texts = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus sem, tristique et sem sit amet, faucibus tincidunt velit. Ut gravida eu neque ac venenatis. Quisque mi massa, placerat nec laoreet id, consectetur eu felis. Vivamus at lectus enim. Fusce et posuere ex. Vestibulum id ligula eu sem tristique porttitor. Nulla feugiat congue augue in ultricies. Suspendisse finibus porta nisl ac hendrerit. Quisque et maximus velit, eget tempus erat. Quisque turpis urna, imperdiet laoreet finibus non, congue auctor libero. Morbi fermentum tristique dolor, at efficitur turpis sollicitudin ultricies. Morbi bibendum dignissim metus. Ut tincidunt tortor felis, nec pretium magna fringilla ac. Morbi vel pellentesque libero, ut pellentesque magna. Nulla ac luctus lacus.",
  "Mauris imperdiet hendrerit ex sit amet scelerisque. Donec quis vestibulum sem. Interdum et malesuada fames ac ante ipsum primis in faucibus. Vestibulum in faucibus quam. Sed porta consectetur dolor, non mollis odio ultricies vitae. Sed consectetur purus ante, id dictum lacus dapibus id. Ut rhoncus nisi felis, eget dapibus eros auctor eget. Maecenas molestie felis nec sem imperdiet, eu viverra dolor consectetur. Phasellus sem enim, volutpat sit amet tempor sed, porta sed arcu. Praesent ante mi, malesuada varius metus sed, facilisis aliquam enim. Aliquam quam sapien, tristique at pretium id, scelerisque a ex. Maecenas facilisis enim nec diam dictum, vitae finibus justo iaculis.",
  "Donec dignissim, odio ac blandit egestas, tortor leo gravida lorem, ut commodo leo felis eu mauris. Proin ante est, ultrices gravida tellus et, porta iaculis velit. Nulla a cursus lacus, sed porttitor metus. Nam nec hendrerit felis. In nec elit in justo convallis bibendum. Morbi imperdiet suscipit urna. Vestibulum vestibulum arcu justo, eget cursus velit condimentum vel. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam risus dui, congue nec nibh et, pulvinar ultricies ex. Nullam viverra ornare enim. Donec magna nisl, dapibus eu est eget, molestie fermentum elit. Maecenas et sem elementum, auctor turpis sit amet, ultrices lorem. Aliquam cursus dui libero, eget porta dolor fringilla eget."
]