// All the pages of the website and their links
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Login from "./pages/auth/Login.jsx";
import ChangePassword from "./pages/auth/ChangePassword.jsx";
import Dashboard from "./pages/dashboard/Dashboard.jsx";
import MemberList from "./pages/members/MemberList.jsx";
import MemberForm from "./pages/members/MemberForm.jsx";
import MemberProfile from "./pages/members/MemberProfile.jsx";
import PlanList from "./pages/plans/PlanList.jsx";
import PlanForm from "./pages/plans/PlanForm.jsx";
import PaymentList from "./pages/payments/PaymentList.jsx";
import RecordPayment from "./pages/payments/RecordPayment.jsx";
import Receipt from "./pages/payments/Receipt.jsx";
import DueList from "./pages/payments/DueList.jsx";
import IncomeReport from "./pages/payments/IncomeReport.jsx";
import CheckIn from "./pages/attendance/CheckIn.jsx";
import AttendanceHistory from "./pages/attendance/AttendanceHistory.jsx";
import ScanCheckIn from "./pages/attendance/ScanCheckIn.jsx";
import MemberCard from "./pages/members/MemberCard.jsx";
import WorkoutList from "./pages/workouts/WorkoutList.jsx";
import WorkoutForm from "./pages/workouts/WorkoutForm.jsx";
import WorkoutPrint from "./pages/workouts/WorkoutPrint.jsx";
import MealList from "./pages/meals/MealList.jsx";
import MealForm from "./pages/meals/MealForm.jsx";
import MealPrint from "./pages/meals/MealPrint.jsx";
import Progress from "./pages/progress/Progress.jsx";
import Leaderboard from "./pages/leaderboard/Leaderboard.jsx";
import LeaderboardAdd from "./pages/leaderboard/LeaderboardAdd.jsx";
import LeaderboardHistory from "./pages/leaderboard/LeaderboardHistory.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Every page below needs login */}
      <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route path="/" element={<Dashboard />} />

        <Route path="/members" element={<MemberList />} />
        <Route path="/members/new" element={<MemberForm />} />
        <Route path="/members/:id" element={<MemberProfile />} />
        <Route path="/members/:id/edit" element={<MemberForm />} />
        <Route path="/members/:id/card" element={<MemberCard />} />

        <Route path="/plans" element={<PlanList />} />
        <Route path="/plans/new" element={<PlanForm />} />
        <Route path="/plans/:id/edit" element={<PlanForm />} />

        <Route path="/payments" element={<PaymentList />} />
        <Route path="/payments/new" element={<RecordPayment />} />
        <Route path="/payments/due" element={<DueList />} />
        <Route path="/payments/report" element={<IncomeReport />} />
        <Route path="/payments/:id/receipt" element={<Receipt />} />

        <Route path="/attendance" element={<CheckIn />} />
        <Route path="/attendance/history" element={<AttendanceHistory />} />
        <Route path="/attendance/scan" element={<ScanCheckIn />} />

        <Route path="/workouts" element={<WorkoutList />} />
        <Route path="/workouts/new" element={<WorkoutForm />} />
        <Route path="/workouts/:id/edit" element={<WorkoutForm />} />
        <Route path="/workouts/:id/print" element={<WorkoutPrint />} />

        <Route path="/meals" element={<MealList />} />
        <Route path="/meals/new" element={<MealForm />} />
        <Route path="/meals/:id/edit" element={<MealForm />} />
        <Route path="/meals/:id/print" element={<MealPrint />} />

        <Route path="/progress" element={<Progress />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/leaderboard/add" element={<LeaderboardAdd />} />
        <Route path="/leaderboard/history" element={<LeaderboardHistory />} />
        <Route path="/password" element={<ChangePassword />} />
      </Route>
    </Routes>
  );
}
