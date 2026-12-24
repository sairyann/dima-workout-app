# Dima's Workout

Interval timer that reads workouts from a Google Sheet. Static files, no build step, hosted on GitHub Pages.

## Sheet setup
Publish two tabs as CSV (File > Share > Publish to web), then paste both links on the app's first screen. They are saved on your device only.

- **Sets** tab columns: `Set, Set Repeat, Step Type, Name, Duration, Reps, Equipment`
- **Workouts** tab columns: `Workout, Set, Set Repeat Override`

## Workout log
The app keeps one line per set: the date, workout, set, number of clean rounds and their total time (timed exercises and rests, plus the clocked time of rep-based exercises). The line is sent after every counted round. A round counts once its last action finishes with no pause, skip or Prev. It still counts if you switch apps or lock the screen while the timer is running. The demo is not logged.

To copy the log to your sheet, add `google-sheet-log.gs` to the sheet (instructions are at the top of that file) and paste the web app link on the app's **Log** screen. The link is saved on your device only.
