// 1️⃣ Find all topics and tasks taught in October
db.topics.find({
  date: { $gte: ISODate("2020-10-01"), $lte: ISODate("2020-10-31") },
});

db.tasks.find({
  date: { $gte: ISODate("2020-10-01"), $lte: ISODate("2020-10-31") },
});

// 2️⃣ Find company drives between 15-Oct-2020 and 31-Oct-2020
db.company_drives.find({
  date: { $gte: ISODate("2020-10-15"), $lte: ISODate("2020-10-31") },
});

// 3️⃣ Find all company drives and students who appeared
db.company_drives.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "students_appeared",
      foreignField: "_id",
      as: "appeared_students",
    },
  },
  {
    $project: {
      company_name: 1,
      date: 1,
      appeared_students: { name: 1, email: 1 },
    },
  },
]);

// 4️⃣ Find number of problems solved by each user
db.codekata.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "user_id",
      foreignField: "_id",
      as: "user",
    },
  },
  { $project: { _id: 0, "user.name": 1, problems_solved: 1 } },
]);

// 5️⃣ Find mentors with more than 15 mentees
db.mentors.find({
  $expr: { $gt: [{ $size: "$student_ids" }, 15] },
});
