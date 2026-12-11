// W9D - Tweets project
// This script stores an array of tweet objects and loops through it
// twice: a while loop for adults (18+) and a for loop for minors (under 18).

// Array of 10 tweet objects.
// Each object has: tweet (string), username (string),
// created_at (string, MM-DD-YYYY), and age (integer).
const tweets = [
  { tweet: "Just finished my first JavaScript loop!", username: "code_newbie", created_at: "01-15-2024", age: 16 },
  { tweet: "Coffee is my love language.", username: "latte_lover", created_at: "02-03-2024", age: 27 },
  { tweet: "Anyone else watching the game tonight?", username: "sports_fan88", created_at: "02-18-2024", age: 34 },
  { tweet: "Homework done, time for video games.", username: "gamer_kid", created_at: "03-07-2024", age: 14 },
  { tweet: "Hiking the Rockies this weekend!", username: "trail_walker", created_at: "03-21-2024", age: 29 },
  { tweet: "Just adopted a puppy and I'm so happy.", username: "dog_mom_22", created_at: "04-02-2024", age: 22 },
  { tweet: "Does anyone have good study tips for exams?", username: "study_buddy", created_at: "04-14-2024", age: 17 },
  { tweet: "New recipe alert: homemade pizza!", username: "chef_charlie", created_at: "05-09-2024", age: 41 },
  { tweet: "My art project finally got finished.", username: "doodle_dan", created_at: "05-25-2024", age: 15 },
  { tweet: "Monday mornings should be illegal.", username: "tired_techie", created_at: "06-10-2024", age: 31 }
];

// ---------- WHILE LOOP: users who are at least 18 ----------
console.log("=== Tweets from users 18 and older (while loop) ===");

let i = 0; // counter starts at the first item in the array

debugger; // pause here when the debugger is open to inspect the array

while (i < tweets.length) {
  // Only print if the user is 18 or older
  if (tweets[i].age >= 18) {
    console.log(tweets[i].tweet, "|", tweets[i].username, "|", tweets[i].created_at);
  }
  i++; // move to the next tweet so the loop eventually ends
}

// ---------- FOR LOOP: users who are under 18 ----------
console.log("=== Tweets from users under 18 (for loop) ===");

for (let j = 0; j < tweets.length; j++) {
  // Only print if the user is under 18
  if (tweets[j].age < 18) {
    console.log(tweets[j].tweet, "|", tweets[j].username, "|", tweets[j].created_at);
  }
}
