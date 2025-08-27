import { PomodoroTimer } from "@/components/timer/PomodoroTimer";

export default function PomodoroPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted flex flex-col">
      <title>Pomodoro Timer - Focus & Productivity</title>
      <meta name="description" content="A beautiful Pomodoro Timer to boost your productivity with 25-minute focus sessions, short breaks, and long breaks. Track your progress and stay focused." />
      <PomodoroTimer />
    </div>
  );
}
