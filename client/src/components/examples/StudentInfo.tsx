import StudentInfo from "../../pages/StudentInfo";
import { ThemeProvider } from "../ThemeProvider";

export default function StudentInfoExample() {
  return (
    <ThemeProvider>
      <StudentInfo />
    </ThemeProvider>
  );
}
