// Fills the database with sample data for testing
// Run with: npm run seed
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { newTransactionNo } from "../src/utils/transaction.js";

const prisma = new PrismaClient();

// Simple random number maker with a fixed start, so the data is the same every time
let seed = 4189;
function random() {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
}
function randInt(min, max) {
  return min + Math.floor(random() * (max - min + 1));
}
function pick(list) {
  return list[Math.floor(random() * list.length)];
}

// Date some days ago (negative = in the future)
function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}

// ---------- Members ----------
// [name, gender, age, goal, status]
// goal decides the workout and meal plan, status decides the payments
const people = [
  ["Kamal Perera", "Male", 34, "loss", "ok"],
  ["Nimali Silva", "Female", 28, "tone", "ok"],
  ["Sahan Fernando", "Male", 24, "gain", "ok"],
  ["Dilini Jayawardena", "Female", 31, "loss", "expiring"],
  ["Ruwan Bandara", "Male", 42, "strength", "ok"],
  ["Tharushi Wickramasinghe", "Female", 21, "beginner", "ok"],
  ["Chamara Rathnayake", "Male", 37, "loss", "expired"],
  ["Ishara Dissanayake", "Female", 26, "cardio", "ok"],
  ["Kasun Herath", "Male", 22, "gain", "ok"],
  ["Sanduni Gunasekara", "Female", 33, "tone", "ok"],
  ["Nuwan Kumara", "Male", 29, "strength", "expiring"],
  ["Hiruni Senanayake", "Female", 19, "beginner", "ok"],
  ["Lahiru Madushanka", "Male", 27, "gain", "ok"],
  ["Pavithra Weerasinghe", "Female", 45, "loss", "ok"],
  ["Amila Karunaratne", "Male", 51, "senior", "inactive"],
  ["Gayan Wijesinghe", "Male", 35, "cardio", "ok"],
  ["Madhavi Ekanayake", "Female", 38, "loss", "expired"],
  ["Dinesh Pathirana", "Male", 23, "gain", "ok"],
  ["Upeksha Abeysekara", "Female", 24, "tone", "ok"],
  ["Roshan Liyanage", "Male", 46, "loss", "ok"],
  ["Chathurika Mendis", "Female", 30, "cardio", "expiring"],
  ["Isuru Udana", "Male", 20, "beginner", "ok"],
  ["Shanika Ranasinghe", "Female", 36, "tone", "ok"],
  ["Prasad Gamage", "Male", 58, "senior", "ok"],
  ["Nethmi Hettiarachchi", "Female", 22, "beginner", "expired"],
  ["Thilina Samarasinghe", "Male", 31, "strength", "ok"],
  ["Anjali Rajapaksha", "Female", 27, "loss", "ok"],
  ["Mahesh Dias", "Male", 40, "loss", "ok"],
  ["Kavindi Amarasinghe", "Female", 18, "beginner", "ok"],
  ["Suresh Ramanathan", "Male", 33, "gain", "expiring"],
  ["Fathima Rizna", "Female", 29, "tone", "ok"],
  ["Mohamed Rifkhan", "Male", 26, "strength", "ok"],
  ["Lakmini Wijeratne", "Female", 62, "senior", "ok"],
  ["Janaka Tennakoon", "Male", 44, "cardio", "expired"],
  ["Sachini Peiris", "Female", 25, "loss", "ok"],
  ["Viraj Kodithuwakku", "Male", 21, "gain", "ok"],
  ["Ayesha Nanayakkara", "Female", 34, "cardio", "ok"],
  ["Sunil Jayasuriya", "Male", 65, "senior", "inactive"],
  ["Rashmi Kulathunga", "Female", 23, "tone", "ok"],
  ["Pradeep Sirisena", "Male", 39, "loss", "ok"],
  ["Hasini Wanigasekara", "Female", 20, "beginner", "expiring"],
  ["Charith Asalanka", "Male", 28, "strength", "ok"],
  ["Thushari Fonseka", "Female", 41, "loss", "inactive"],
  ["Arjun Selvaraj", "Male", 30, "cardio", "ok"],
  ["Malsha Edirisinghe", "Female", 26, "tone", "expired"],
  ["Dulan Weerakkody", "Male", 25, "gain", "ok"],
  ["Nadeesha Munasinghe", "Female", 32, "loss", "ok"],
  ["Ravindu Lakshan", "Male", 19, "beginner", "ok"],
  ["Shehani Kariyawasam", "Female", 48, "senior", "ok"],
  ["Tharindu Jayalath", "Male", 36, "strength", "ok"],
  ["Imesha Gunawardena", "Female", 27, "cardio", "ok"],
  ["Buddhika Rathnayake", "Male", 52, "loss", "ok"],
];

// More members made from name lists, so the gym looks busy
const maleNames = ["Asanka", "Chathura", "Dinesh", "Eranga", "Gayan", "Harsha", "Isuru", "Janith", "Kasun", "Lahiru", "Mahesh", "Nuwan", "Pasan", "Roshan", "Sandun", "Thilina", "Udara", "Vimukthi", "Yasith", "Amila", "Dasun", "Heshan", "Kavindu", "Malith", "Niroshan", "Prabath", "Ramesh", "Sajith", "Tharaka", "Chanaka", "Rizwan", "Kumaran", "Shiran", "Lasith", "Oshada"];
const femaleNames = ["Anjali", "Chamodi", "Dulani", "Erandi", "Gayani", "Hiruni", "Ishara", "Kavya", "Lakshika", "Madushani", "Nethmi", "Oshadi", "Piumi", "Rasanjali", "Sanduni", "Thisuri", "Upeksha", "Vihanga", "Yashodha", "Amaya", "Dinithi", "Hansika", "Kaushalya", "Minoli", "Nadeeka", "Sewwandi", "Tharushika", "Fathima", "Priya", "Sajani"];
const surnames = ["Perera", "Silva", "Fernando", "De Silva", "Bandara", "Herath", "Dissanayake", "Rajapaksha", "Gunasekara", "Senanayake", "Wijesinghe", "Ekanayake", "Abeysekara", "Amarasinghe", "Karunaratne", "Liyanage", "Mendis", "Ranasinghe", "Samarakoon", "Weerasinghe", "Jayasinghe", "Pathirana", "Hettiarachchi", "Kumarasinghe", "Wickramaratne", "Gamage", "Madushanka", "Navaratne", "Premadasa", "Udugama"];

const usedNames = new Set(people.map((p) => p[0]));
while (people.length < 120) {
  const gender = random() < 0.6 ? "Male" : "Female";
  const name = pick(gender === "Male" ? maleNames : femaleNames) + " " + pick(surnames);
  if (usedNames.has(name)) continue;
  usedNames.add(name);

  const age = randInt(17, 62);
  let goal = pick(["loss", "loss", "gain", "beginner", "strength", "tone", "cardio"]);
  if (age > 55) goal = "senior";
  const r = random();
  // Only a few hand picked members are "expiring", so the dashboard shows about 6 payments due
  const status = r < 0.78 ? "ok" : r < 0.9 ? "expired" : "inactive";
  people.push([name, gender, age, goal, status]);
}

const towns = [
  "Colombo 05", "Maharagama", "Nugegoda", "Dehiwala", "Kottawa", "Homagama", "Battaramulla",
  "Kaduwela", "Piliyandala", "Moratuwa", "Kiribathgoda", "Malabe", "Pannipitiya", "Boralesgamuwa",
];
const streets = [
  "Temple Road", "Station Road", "High Level Road", "Lake Drive", "Flower Road", "School Lane",
  "Hospital Road", "Kandy Road", "Galle Road", "Old Road", "Park Avenue", "Pagoda Road",
];

// ---------- Plans ----------
const planList = [
  { name: "Monthly", price: 4000, durationDays: 30, description: "Full gym access for 1 month" },
  { name: "3 Months", price: 11000, durationDays: 90, description: "Save Rs. 1000" },
  { name: "6 Months", price: 20000, durationDays: 180, description: "Save Rs. 4000" },
  { name: "Yearly", price: 36000, durationDays: 365, description: "Best value, 12 months access" },
  { name: "Student Monthly", price: 3000, durationDays: 30, description: "For school and university students with ID" },
  { name: "Day Pass", price: 500, durationDays: 1, description: "Gym access for 1 day" },
  { name: "Weekly", price: 1500, durationDays: 7, description: "Short term access for 7 days" },
  { name: "Personal Training", price: 12000, durationDays: 30, description: "1 month with a personal trainer, 3 sessions a week" },
];

// ---------- Workout plans ----------
// [day, exercise, sets, reps, weight in kg (null = body weight)]
const workoutPlans = {
  "Fat Loss Plan": {
    note: "Keep rest between sets to 45 seconds. Walk 8000 steps on days you do not come to the gym.",
    exercises: [
      ["Monday", "Treadmill Brisk Walk", 1, "20 min", null],
      ["Monday", "Goblet Squat", 3, "15", 12],
      ["Monday", "Push Ups", 3, "12", null],
      ["Monday", "Dumbbell Row", 3, "12", 10],
      ["Monday", "Plank", 3, "40 sec", null],
      ["Wednesday", "Cycling", 1, "25 min", null],
      ["Wednesday", "Walking Lunges", 3, "12 each leg", 6],
      ["Wednesday", "Lat Pulldown", 3, "12", 30],
      ["Wednesday", "Dumbbell Shoulder Press", 3, "12", 7],
      ["Wednesday", "Mountain Climbers", 3, "30 sec", null],
      ["Friday", "Rowing Machine", 1, "15 min", null],
      ["Friday", "Leg Press", 3, "15", 60],
      ["Friday", "Chest Press Machine", 3, "12", 25],
      ["Friday", "Seated Cable Row", 3, "12", 30],
      ["Friday", "Bicycle Crunch", 3, "20", null],
      ["Saturday", "Treadmill Intervals", 1, "10 x 1 min fast", null],
      ["Saturday", "Kettlebell Swing", 4, "15", 12],
      ["Saturday", "Burpees", 3, "10", null],
      ["Saturday", "Jump Rope", 3, "1 min", null],
    ],
  },
  "Muscle Gain Plan": {
    note: "Rest 90 seconds between sets. Add 2.5 kg when you can finish all reps with good form.",
    exercises: [
      ["Monday", "Barbell Bench Press", 4, "8-10", 50],
      ["Monday", "Incline Dumbbell Press", 3, "10", 18],
      ["Monday", "Cable Fly", 3, "12", 12.5],
      ["Monday", "Tricep Pushdown", 3, "12", 20],
      ["Monday", "Overhead Dumbbell Extension", 3, "10", 14],
      ["Tuesday", "Deadlift", 4, "6", 80],
      ["Tuesday", "Pull Ups", 3, "8", null],
      ["Tuesday", "Barbell Row", 4, "10", 45],
      ["Tuesday", "Barbell Curl", 3, "10", 25],
      ["Tuesday", "Hammer Curl", 3, "12", 12],
      ["Thursday", "Back Squat", 4, "8", 70],
      ["Thursday", "Romanian Deadlift", 3, "10", 50],
      ["Thursday", "Leg Extension", 3, "12", 35],
      ["Thursday", "Lying Leg Curl", 3, "12", 30],
      ["Thursday", "Standing Calf Raise", 4, "15", 40],
      ["Friday", "Overhead Press", 4, "8", 35],
      ["Friday", "Lateral Raise", 4, "12", 8],
      ["Friday", "Rear Delt Fly", 3, "12", 7],
      ["Friday", "Barbell Shrug", 3, "12", 50],
      ["Saturday", "EZ Bar Curl", 3, "10", 25],
      ["Saturday", "Close Grip Bench Press", 3, "8", 40],
      ["Saturday", "Preacher Curl", 3, "10", 20],
      ["Saturday", "Dips", 3, "10", null],
      ["Saturday", "Hanging Leg Raise", 3, "12", null],
    ],
  },
  "Newcomer Basic Plan": {
    note: "Learn the movements first. Use light weights and ask a trainer to check your form.",
    exercises: [
      ["Monday", "Treadmill Walk", 1, "10 min", null],
      ["Monday", "Leg Press", 3, "12", 40],
      ["Monday", "Chest Press Machine", 3, "12", 20],
      ["Monday", "Lat Pulldown", 3, "12", 25],
      ["Monday", "Plank", 3, "20 sec", null],
      ["Wednesday", "Exercise Bike", 1, "10 min", null],
      ["Wednesday", "Bodyweight Squat", 3, "15", null],
      ["Wednesday", "Seated Row Machine", 3, "12", 25],
      ["Wednesday", "Dumbbell Shoulder Press", 3, "10", 5],
      ["Wednesday", "Glute Bridge", 3, "15", null],
      ["Friday", "Cross Trainer", 1, "10 min", null],
      ["Friday", "Goblet Squat", 3, "10", 8],
      ["Friday", "Knee Push Ups", 3, "10", null],
      ["Friday", "Dumbbell Row", 3, "10", 8],
      ["Friday", "Dead Bug", 3, "10", null],
    ],
  },
  "Strength Plan (5x5)": {
    note: "Warm up with an empty bar first. Rest 3 minutes between heavy sets.",
    exercises: [
      ["Monday", "Back Squat", 5, "5", 90],
      ["Monday", "Bench Press", 5, "5", 65],
      ["Monday", "Barbell Row", 5, "5", 60],
      ["Wednesday", "Back Squat", 5, "5", 85],
      ["Wednesday", "Overhead Press", 5, "5", 40],
      ["Wednesday", "Deadlift", 1, "5", 110],
      ["Wednesday", "Ab Wheel Rollout", 3, "10", null],
      ["Friday", "Back Squat", 5, "5", 92.5],
      ["Friday", "Bench Press", 5, "5", 67.5],
      ["Friday", "Barbell Row", 5, "5", 62.5],
      ["Friday", "Chin Ups", 3, "Max", null],
    ],
  },
  "Toning Plan": {
    note: "Light weights with more reps. Short 30 second rests keep the heart rate up.",
    exercises: [
      ["Monday", "Sumo Squat", 3, "15", 10],
      ["Monday", "Hip Thrust", 4, "12", 30],
      ["Monday", "Cable Kickback", 3, "15 each leg", 5],
      ["Monday", "Side Lying Leg Raise", 3, "20", null],
      ["Monday", "Treadmill Incline Walk", 1, "20 min", null],
      ["Tuesday", "Dumbbell Chest Press", 3, "12", 6],
      ["Tuesday", "Lat Pulldown", 3, "12", 20],
      ["Tuesday", "Dumbbell Lateral Raise", 3, "15", 3],
      ["Tuesday", "Tricep Kickback", 3, "15", 4],
      ["Tuesday", "Dumbbell Bicep Curl", 3, "15", 4],
      ["Thursday", "Step Ups", 3, "12 each leg", 5],
      ["Thursday", "Romanian Deadlift", 3, "12", 16],
      ["Thursday", "Glute Bridge", 3, "20", null],
      ["Thursday", "Leg Abduction Machine", 3, "15", 25],
      ["Saturday", "Zumba Class", 1, "45 min", null],
      ["Saturday", "Russian Twist", 3, "20", 4],
      ["Saturday", "Plank", 3, "45 sec", null],
      ["Saturday", "Flutter Kicks", 3, "30 sec", null],
    ],
  },
  "Cardio Endurance Plan": {
    note: "Keep a steady pace you can talk at for long sessions. Drink water during the workout.",
    exercises: [
      ["Monday", "Treadmill Run", 1, "30 min", null],
      ["Monday", "Jump Rope", 5, "2 min", null],
      ["Monday", "Box Jumps", 3, "10", null],
      ["Tuesday", "Rowing Machine", 1, "20 min", null],
      ["Tuesday", "Kettlebell Swing", 4, "20", 16],
      ["Tuesday", "Battle Ropes", 4, "30 sec", null],
      ["Thursday", "Cycling Intervals", 1, "8 x 30 sec sprint", null],
      ["Thursday", "Walking Lunges", 3, "20", null],
      ["Thursday", "Burpees", 4, "12", null],
      ["Saturday", "Long Run", 1, "5 km", null],
      ["Saturday", "Stretching", 1, "15 min", null],
    ],
  },
  "Senior Fitness Plan": {
    note: "Move slowly and stop if you feel dizzy or have pain. Hold the rails on the machines.",
    exercises: [
      ["Monday", "Treadmill Slow Walk", 1, "15 min", null],
      ["Monday", "Chair Squat", 2, "10", null],
      ["Monday", "Wall Push Ups", 2, "10", null],
      ["Monday", "Resistance Band Row", 2, "12", null],
      ["Wednesday", "Exercise Bike", 1, "15 min", null],
      ["Wednesday", "Leg Press", 2, "12", 20],
      ["Wednesday", "Seated Shoulder Press Machine", 2, "10", 10],
      ["Wednesday", "Calf Raise Holding a Chair", 2, "12", null],
      ["Friday", "Cross Trainer", 1, "10 min", null],
      ["Friday", "Seated Leg Extension", 2, "12", 15],
      ["Friday", "Dumbbell Bicep Curl", 2, "12", 3],
      ["Friday", "Stand on One Leg", 3, "20 sec", null],
    ],
  },
};

// ---------- Meal plans ----------
// Every meal plan has its own food list that matches the title
const mealPlans = {
  "High Protein Meal Plan":
    "Breakfast (7.00 am): 3 boiled eggs, 2 slices whole wheat bread, plain tea without sugar\n" +
    "Mid morning (10.00 am): 1 cup plain yoghurt with a banana\n" +
    "Lunch (1.00 pm): 1 cup red rice, 150 g grilled chicken breast, dhal curry, gotukola sambol\n" +
    "After workout: 1 scoop whey protein in water, or 1 glass milk with 2 tbsp peanuts\n" +
    "Dinner (8.00 pm): 3 string hoppers, 150 g tuna fish curry, small amount of pol sambol\n" +
    "Water: 3 litres a day",
  "Low Carb Meal Plan":
    "Breakfast: Omelette with 2 eggs, onion, tomato and green chilli, black coffee\n" +
    "Mid morning: Cucumber sticks and a handful of almonds\n" +
    "Lunch: Large plate of vegetables (beans, carrot, leeks, cabbage), 150 g fish curry, no rice or only half a cup\n" +
    "Evening: Green tea and 1 boiled egg\n" +
    "Dinner: Grilled chicken with mallum and a tomato and cucumber salad\n" +
    "Avoid: White rice, bread, noodles, sugar, soft drinks and short eats",
  "Weight Loss Meal Plan":
    "Breakfast: 1 cup kola kenda (herbal porridge) with 1 boiled egg\n" +
    "Mid morning: 1 guava or a slice of papaya\n" +
    "Lunch: Half cup red rice, 3 vegetable curries, a small piece of fish\n" +
    "Evening: Green tea with half a cup of boiled chickpeas (kadala)\n" +
    "Dinner (before 7.30 pm): 2 small kurakkan roti with dhal and salad\n" +
    "Target: About 1500 kcal a day. No fried food, no sweets, no sugar in tea",
  "Vegetarian Meal Plan":
    "Breakfast: Oats with milk, chopped fruit and 1 tbsp chia seeds\n" +
    "Mid morning: 1 cup boiled green gram (mung ata)\n" +
    "Lunch: 1 cup red rice, soya meat curry, dhal, beetroot curry, mallum\n" +
    "Evening: Plain yoghurt with a handful of peanuts\n" +
    "Dinner: 3 thosai with sambar and coconut chutney\n" +
    "Protein comes from soya, dhal, chickpeas, green gram, milk and curd",
  "Muscle Gain Meal Plan":
    "Breakfast: 2 whole eggs and 2 egg whites, 4 slices bread with peanut butter, 1 banana, 1 glass milk\n" +
    "Mid morning: 2 pieces kiribath with lunu miris\n" +
    "Lunch: 2 cups rice, 200 g chicken curry, dhal, vegetables, 1 papadam\n" +
    "Before workout: 2 bananas and 4 dates\n" +
    "After workout: Protein shake with half a cup of oats\n" +
    "Dinner: Chicken kottu with less oil, or 4 roti with chicken curry\n" +
    "Before bed: 1 glass warm milk. Target about 3000 kcal a day",
  "Diabetic Friendly Meal Plan":
    "Breakfast: Boiled cowpea (1 cup) with pol sambol, tea without sugar\n" +
    "Mid morning: 1 small guava or half an apple\n" +
    "Lunch: Half cup red rice, karawila (bitter gourd) curry, fish curry, gotukola sambol\n" +
    "Evening: A handful of peanuts with green tea\n" +
    "Dinner: Vegetable soup with 1 boiled egg, or 2 kurakkan roti\n" +
    "Rules: Eat at the same time every day. No sugar, no white bread, no fruit juice",
  "Student Budget Meal Plan":
    "Breakfast: 2 boiled eggs with bread, or 1 cup boiled kadala\n" +
    "Lunch: Rice and curry from home with an egg or haal masso fried in less oil\n" +
    "Evening: 1 banana and a packet of fresh milk\n" +
    "Dinner: String hoppers with dhal and egg curry\n" +
    "Cheap protein: Eggs, sprats, dhal, soya meat and milk",
};

// Extra line added to custom meal plans
const mealNotes = [
  "No milk products (lactose intolerant).",
  "Allergic to peanuts, use cashew or seeds instead.",
  "Less salt because of high blood pressure.",
  "Eat dinner before 8.00 pm because of night shift.",
  "Add one more boiled egg at breakfast.",
];

// Which workout and meal plans fit each goal
const goals = {
  loss: { workout: "Fat Loss Plan", meals: ["Weight Loss Meal Plan", "Low Carb Meal Plan"] },
  gain: { workout: "Muscle Gain Plan", meals: ["Muscle Gain Meal Plan", "High Protein Meal Plan"] },
  beginner: { workout: "Newcomer Basic Plan", meals: ["Student Budget Meal Plan", "High Protein Meal Plan", "Vegetarian Meal Plan"] },
  strength: { workout: "Strength Plan (5x5)", meals: ["High Protein Meal Plan", "Muscle Gain Meal Plan"] },
  tone: { workout: "Toning Plan", meals: ["Low Carb Meal Plan", "Vegetarian Meal Plan", "High Protein Meal Plan"] },
  cardio: { workout: "Cardio Endurance Plan", meals: ["High Protein Meal Plan", "Vegetarian Meal Plan"] },
  senior: { workout: "Senior Fitness Plan", meals: ["Diabetic Friendly Meal Plan"] },
};

const progressNotes = [
  "Good progress", "Missed one week, back on track", "Diet is better now", "Started extra cardio",
  "Came back after a holiday", "Increased the weights", "Feeling stronger", "Sleeping better",
  "Knee pain, took it easy", "Very consistent this month", null, null, null,
];
const paymentNotes = ["Renewal", "Paid by father", "Paid in advance", "Late renewal", "Paid by spouse", null, null, null, null];

// Rounds a weight to what is in the gym (2.5 kg plates, 1 kg dumbbells)
function roundWeight(w) {
  if (w >= 20) return Math.round(w / 2.5) * 2.5;
  return Math.max(1, Math.round(w));
}

async function main() {
  // Clear old data (children first)
  await prisma.progress.deleteMany();
  await prisma.meal.deleteMany();
  await prisma.exercise.deleteMany();
  await prisma.workout.deleteMany();
  await prisma.attendance.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.member.deleteMany();
  await prisma.plan.deleteMany();
  await prisma.admin.deleteMany();

  // Admin login: admin / admin123
  await prisma.admin.create({
    data: { username: "admin", password: await bcrypt.hash("admin123", 10) },
  });

  const plans = {};
  for (const p of planList) {
    plans[p.name] = await prisma.plan.create({ data: p });
  }

  // Common workout and meal plans. Most members share these.
  const commonWorkouts = {};
  for (const [title, plan] of Object.entries(workoutPlans)) {
    commonWorkouts[title] = await prisma.workout.create({
      data: {
        title,
        details: plan.note,
        common: true,
        createdAt: daysAgo(460),
        exercises: {
          create: plan.exercises.map(([day, name, sets, reps, weight]) => ({ day, name, sets, reps, weight })),
        },
      },
    });
  }
  const commonMeals = {};
  for (const [title, details] of Object.entries(mealPlans)) {
    commonMeals[title] = await prisma.meal.create({
      data: { title, details, common: true, createdAt: daysAgo(460) },
    });
  }

  for (let i = 0; i < people.length; i++) {
    const [fullName, gender, age, goal, status] = people[i];
    const [first, last] = fullName.split(" ");

    // Choose a plan that suits the member
    let planName = pick(["Monthly", "Monthly", "3 Months", "6 Months", "Yearly"]);
    if (age < 23) planName = "Student Monthly";
    if (i === 4 || i === 19 || i === 41) planName = "Personal Training";
    if (i === 47) planName = "Weekly";
    if (i >= 52 && random() < 0.05) planName = "Personal Training";
    const plan = plans[planName];
    const len = plan.durationDays;

    // How many days ago they joined, picked so the status comes out right
    let joined;
    let count; // number of payments
    if (status === "expiring") {
      count = planName === "Weekly" ? 2 : randInt(1, 3);
      joined = count * len - randInt(1, 6); // expires in 1 to 6 days
    } else if (status === "expired") {
      count = randInt(1, 3);
      joined = count * len + randInt(3, Math.min(25, len - 1)); // expired a few days ago
    } else if (status === "inactive") {
      count = randInt(2, 4);
      joined = count * len + randInt(60, 120); // stopped coming long ago
    } else {
      // Most members have been here for months, some for over a year
      if (planName === "Weekly") joined = randInt(8, 20);
      else joined = random() < 0.6 ? randInt(180, 450) : randInt(10, 180);
      count = Math.ceil(joined / len);
      // Keep the next payment more than a week away (only "expiring" members are due soon)
      if (len > 8 && count * len - joined <= 7) joined = count * len - randInt(8, len - 1);
    }

    const member = await prisma.member.create({
      data: {
        fullName,
        gender,
        phone: "07" + pick(["0", "1", "2", "4", "5", "6", "7", "8"]) + randInt(1000000, 9999999),
        email: random() < 0.2 ? null : first.toLowerCase() + "." + last.toLowerCase().slice(0, 5) + randInt(1, 99) + pick(["@gmail.com", "@gmail.com", "@yahoo.com"]),
        address: "No. " + randInt(3, 280) + ", " + pick(streets) + ", " + pick(towns),
        birthDate: new Date(new Date().getFullYear() - age, randInt(0, 11), randInt(1, 28)),
        joinDate: daysAgo(joined),
        planId: plan.id,
        active: status !== "inactive",
      },
    });

    // Payments, one for every plan period since joining
    const payments = [];
    let paid = joined;
    for (let p = 0; p < count; p++) {
      const time = daysAgo(paid);
      time.setHours(randInt(6, 20), randInt(0, 59), 0, 0);
      payments.push({
        transactionNo: newTransactionNo(),
        memberId: member.id,
        planId: plan.id,
        amount: plan.price,
        paidAt: time,
        expiryDate: daysAgo(paid - len),
        note: p === 0 ? "Joining payment" : pick(paymentNotes),
      });
      paid -= len;
    }
    await prisma.payment.createMany({ data: payments });
    await prisma.member.update({ where: { id: member.id }, data: { expiryDate: daysAgo(paid) } });

    // Attendance since joining (up to about 15 months)
    const lastDay = status === "inactive" ? Math.max(paid, 60) : status === "expired" ? paid : 0;
    const often = 0.25 + random() * 0.55; // how often this member comes
    const hour = pick([5, 6, 6, 7, 8, 10, 13, 16, 17, 18, 18, 19, 20]); // usual time
    const visits = [];
    for (let d = Math.min(joined, 450); d >= lastDay; d--) {
      const time = daysAgo(d);
      const chance = time.getDay() === 0 ? often * 0.3 : often; // fewer on Sundays
      if (random() < chance) {
        time.setHours(hour + randInt(-1, 1), randInt(0, 59), 0, 0);
        if (time < new Date()) visits.push({ memberId: member.id, checkIn: time });
      }
    }
    await prisma.attendance.createMany({ data: visits });

    // Progress: one record every month since joining (up to 15)
    const height = gender === "Male" ? randInt(163, 183) : randInt(150, 168);
    let weight = (height - 100) * (goal === "loss" ? 1.2 : goal === "gain" ? 0.85 : 1) + randInt(-4, 4);
    let change = 0; // kg per month
    if (goal === "loss") change = -1 - random() * 1.5;
    if (goal === "gain") change = 0.5 + random() * 0.8;
    if (goal === "tone" || goal === "cardio") change = -0.4 - random() * 0.6;
    const records = [];
    const months = Math.min(14, Math.floor(joined / 30));
    for (let m = months; m >= 0; m--) {
      const w = Number(weight.toFixed(1));
      records.push({
        memberId: member.id,
        weight: w,
        height,
        bmi: Number((w / (height / 100) ** 2).toFixed(1)),
        date: daysAgo(joined - (months - m) * 30),
        note: m === months ? "Measured on joining day" : pick(progressNotes),
      });
      weight += change + (random() - 0.5);
    }
    await prisma.progress.createMany({ data: records });

    // Workout plan: new members get the newcomer plan, others the plan for their goal.
    // About 1 in 8 members has a custom plan with weights changed for them.
    const workoutTitle = joined < 30 ? "Newcomer Basic Plan" : goals[goal].workout;
    let workoutId = commonWorkouts[workoutTitle].id;
    if (random() < 0.12) {
      const plan = workoutPlans[workoutTitle];
      const scale = (gender === "Female" ? 0.6 : 1) * (age > 50 ? 0.7 : 1) * (0.85 + random() * 0.3);
      const custom = await prisma.workout.create({
        data: {
          title: workoutTitle + " (" + fullName + ")",
          details: plan.note,
          createdAt: daysAgo(randInt(0, joined)),
          exercises: {
            create: plan.exercises.map(([day, name, sets, reps, w]) => ({
              day, name, sets, reps,
              weight: w === null ? null : roundWeight(w * scale),
            })),
          },
        },
      });
      workoutId = custom.id;
    }

    // Meal plan for the goal, a few members have a custom one
    const mealTitle = pick(goals[goal].meals);
    let mealId = commonMeals[mealTitle].id;
    if (random() < 0.1) {
      const custom = await prisma.meal.create({
        data: {
          title: mealTitle + " (" + fullName + ")",
          details: mealPlans[mealTitle] + "\nNote: " + pick(mealNotes),
          createdAt: daysAgo(randInt(0, joined)),
        },
      });
      mealId = custom.id;
    }

    await prisma.member.update({ where: { id: member.id }, data: { workoutId, mealId } });
  }

  console.log("Sample data added");
}

main().finally(() => prisma.$disconnect());
