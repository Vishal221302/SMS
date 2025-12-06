
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Pages/Login";
import Signup from "./Pages/signup";
import StudentList from "./Pages/StudentList";
import Dashboard from "./Pages/DashboardOverview";
import TeacherList from "./Pages/TeacherList";
import FeeStructurePage from "./Pages/FeeStructure";
import PaymentRecording from "./Pages/PaymentRecording";
import ReceiptGeneration from "./Pages/FeeReciepts";
import PendingFees from "./Pages/PanddingFees";
import AttendanceDashboard from "./Pages/AttendanceDashboard";
import TeacherAttendance from "./Pages/TeacherAttendance";
import StudentAttendance from "./Pages/StudentAttendance";
import AttendanceReports from "./Pages/AttendanceRepoers";
import Calendar from "./Pages/SchoolCalendar";
import EventsPage from "./Pages/Events";
import Holidays from "./Pages/Holidays";
import MarksEntry from "./Pages/Mark";
import ExamSchedule from "./Pages/ScheduleExam";
import ReportCards from "./Pages/ReportsCards";
import MessagingSystem from "./Pages/Communication/MessageSystems";
import NoticeDisplay from "./Pages/Communication/NoticeBoard";
import NoticeBoard from "./Pages/Communication/NoticeBoardManagements";
import StudentReports from "./Pages/Reports/StudentReports";
import FeeCollectionReports from "./Pages/Reports/FeeReports";
import AttendanceReportsAll from "./Pages/Reports/AttendanceReports";
import StudentDashboard from "./Pages/StudentsDashboard/Studentsdashboard";
import StudentAssignments from "./Pages/StudentsDashboard/StudentAssignments";
import Attendance from "./Pages/StudentsDashboard/StudentAttendance";
import StudentFees from "./Pages/StudentsDashboard/StudentsFee";
import StudentGrades from "./Pages/StudentsDashboard/StudentsGrade";
import StudentNotices from "./Pages/StudentsDashboard/StudentNotice";
import StudentProfile from "./Pages/StudentsDashboard/StudentsProfile";
import ForgotPassword from "./Pages/ForgotPassword";
import AssignmentsPage from "./Pages/SubjectAssignment";
import SubjectsPage from "./Pages/SubjectManagements";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/students/list" element={<StudentList/>} />
        <Route path="/teachers/list" element={<TeacherList/>} />
        <Route path="/fees/structure" element={<FeeStructurePage/>} />
        <Route path="/fees/payments" element={<PaymentRecording/>} />
        <Route path="/fees/receipts" element={<ReceiptGeneration/>} />
        <Route path="/fees/pending" element={<PendingFees/>} />
        <Route path="/attendance" element={<AttendanceDashboard/>} />
        <Route path="/attendance/teachers" element={<TeacherAttendance/>} />
        <Route path="/attendance/students" element={<StudentAttendance/>} />
        <Route path="/attendance/reports" element={<AttendanceReports/>} />
        <Route path="/calendar" element={<Calendar/>} />
        <Route path="/events" element={<EventsPage/>} />
        <Route path="/holidays" element={<Holidays/>} />
        <Route path="/exams/marks" element={<MarksEntry/>} />
        <Route path="/exams/schedule" element={<ExamSchedule/>} />
        <Route path="/exams/reports" element={<ReportCards/>} />
        <Route path="/messages" element={<MessagingSystem/>} />
        <Route path="/notices" element={<NoticeBoard/>} />
        <Route path="/notice-board" element={<NoticeDisplay/>} />
        <Route path="/reports/students" element={<StudentReports/>} />
        <Route path="/reports/fees" element={<FeeCollectionReports/>} />
        <Route path="/reports/attendance" element={<AttendanceReportsAll />} />
        <Route path="/forgot-password" element={<ForgotPassword/>} />
        <Route path="/teachers/assignments" element={<AssignmentsPage/>} />
        <Route path="/teachers/subject" element={<SubjectsPage/>} />

        {/* ---------------------------------------------------------------------------------------------------------------- */}
        <Route path="/student-portal" element={<StudentDashboard/>} />
        <Route path="/student-portal/assignments" element={<StudentAssignments/>} />
        <Route path="/student-portal/attendance" element={<Attendance/>} />
        <Route path="/student-portal/fees" element={<StudentFees/>} />
        <Route path="/student-portal/grades" element={<StudentGrades/>} />
        <Route path="/student-portal/notices" element={<StudentNotices/>} />
        <Route path="/student-portal/profile" element={<StudentProfile/>} />
        
        
      </Routes>

    </BrowserRouter>
  )
}

export default App
