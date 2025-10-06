import NoticeBoard from "../../pages/NoticeBoard";
import { ThemeProvider } from "../ThemeProvider";

export default function NoticeBoardExample() {
  return (
    <ThemeProvider>
      <NoticeBoard />
    </ThemeProvider>
  );
}
