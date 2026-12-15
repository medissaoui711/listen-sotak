# Recording lifecycle test scope

## Automated coverage

The Node test suite verifies the deterministic lifecycle helpers used by the browser recording flow:

- A newer recording session invalidates an older asynchronous permission request.
- Clearing or unmounting invalidates pending work before it can create a stale recording URL.
- Recorder activity is recognized for recording and paused states, but not inactive or missing state.
- Empty or invalid audio chunks are ignored.
- Track cleanup continues when an individual browser track throws during stop.

## Browser verification still required

Node tests do not emulate browser permissions, MediaRecorder codecs, audio hardware, or real object URL playback. Before production release, run the manual smoke checks in a supported HTTPS browser:

1. Start a recording and confirm the browser microphone permission prompt.
2. Deny permission and confirm a clear error appears without a stuck recording indicator.
3. Grant permission, pause, resume, stop, and play the resulting recording.
4. Clear a recording while active and confirm the microphone indicator turns off and no recording reappears.
5. Start a recording, leave the page while the permission prompt is pending, then grant permission; confirm the late stream is stopped.
6. Navigate away during recording and confirm the microphone indicator turns off.
7. Repeat start/stop/clear several times and inspect for stale audio URLs or duplicate active streams.
8. Test a browser without MediaRecorder or getUserMedia support and confirm the fallback error is understandable.

Record browser, OS, permission choice, and pass/fail for each check. Do not claim these checks passed until executed on real browsers.
