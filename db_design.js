// USERS COLLECTION
db.users.insertMany([
  {
    _id: ObjectId("66f01"),
    name: "Aarav",
    email: "aarav@gmail.com",
    batch: "B45WD",
    mentor_id: ObjectId("m1"),
  },
  {
    _id: ObjectId("66f02"),
    name: "Diya",
    email: "diya@gmail.com",
    batch: "B45WD",
    mentor_id: ObjectId("m1"),
  },
  {
    _id: ObjectId("66f03"),
    name: "Kabir",
    email: "kabir@gmail.com",
    batch: "B45WD",
    mentor_id: ObjectId("m2"),
  },
  {
    _id: ObjectId("66f04"),
    name: "Riya",
    email: "riya@gmail.com",
    batch: "B45WD",
    mentor_id: ObjectId("m2"),
  },
]);

//  CODEKATA COLLECTION
db.codekata.insertMany([
  { user_id: ObjectId("66f01"), problems_solved: 80 },
  { user_id: ObjectId("66f02"), problems_solved: 50 },
  { user_id: ObjectId("66f03"), problems_solved: 65 },
  { user_id: ObjectId("66f04"), problems_solved: 40 },
]);

// ATTENDANCE COLLECTION
db.attendance.insertMany([
  { user_id: ObjectId("66f01"), date: ISODate("2020-10-16"), status: "absent" },
  {
    user_id: ObjectId("66f02"),
    date: ISODate("2020-10-18"),
    status: "present",
  },
  { user_id: ObjectId("66f03"), date: ISODate("2020-10-20"), status: "absent" },
  {
    user_id: ObjectId("66f04"),
    date: ISODate("2020-10-22"),
    status: "present",
  },
]);

// TOPICS COLLECTION
db.topics.insertMany([
  {
    _id: ObjectId("t1"),
    topic: "JavaScript Basics",
    date: ISODate("2020-10-10"),
  },
  { _id: ObjectId("t2"), topic: "React Hooks", date: ISODate("2020-10-20") },
  {
    _id: ObjectId("t3"),
    topic: "Node.js Introduction",
    date: ISODate("2020-11-05"),
  },
]);

// TASKS COLLECTION
db.tasks.insertMany([
  {
    topic_id: ObjectId("t1"),
    task_name: "JavaScript Task",
    date: ISODate("2020-10-11"),
    submitted_users: [ObjectId("66f01"), ObjectId("66f02")],
  },
  {
    topic_id: ObjectId("t2"),
    task_name: "React Task",
    date: ISODate("2020-10-21"),
    submitted_users: [ObjectId("66f02")],
  },
  {
    topic_id: ObjectId("t3"),
    task_name: "Node Task",
    date: ISODate("2020-11-06"),
    submitted_users: [ObjectId("66f03")],
  },
]);

db.company_drives.insertMany([
  {
    company_name: "Google",
    date: ISODate("2020-10-20"),
    students_appeared: [ObjectId("66f01"), ObjectId("66f03")],
  },
  {
    company_name: "Amazon",
    date: ISODate("2020-10-25"),
    students_appeared: [ObjectId("66f02")],
  },
  {
    company_name: "Microsoft",
    date: ISODate("2020-11-05"),
    students_appeared: [ObjectId("66f01"), ObjectId("66f04")],
  },
]);

// MENTORS COLLECTION
db.mentors.insertMany([
  {
    _id: ObjectId("m1"),
    name: "John Doe",
    student_ids: [ObjectId("66f01"), ObjectId("66f02")],
  },
  {
    _id: ObjectId("m2"),
    name: "Jane Smith",
    student_ids: [ObjectId("66f03"), ObjectId("66f04")],
  },
]);
