import Courses from "../../pages/Courses";
import { ThemeProvider } from "../ThemeProvider";

export default function CoursesExample() {
  return (
    <ThemeProvider>
      <Courses />
    </ThemeProvider>
  );
}
