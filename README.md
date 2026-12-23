# dima-workout-app

Interval timer that reads workouts from a Google Sheet. Static files, no build step, hosted on GitHub Pages.

## Sheet setup
Publish two tabs as CSV (File > Share > Publish to web), then paste both links on the app's first screen. They are saved on your device only.

- **Sets** tab columns: `Set, Set Repeat, Step Type, Name, Duration, Reps, Equipment`
- **Workouts** tab columns: `Workout, Set, Set Repeat Override`
