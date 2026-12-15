import test from "node:test";
import assert from "node:assert/strict";
import {
  createSessionGuard,
  isRecorderActive,
  shouldKeepAudioChunk,
  stopTracks,
} from "../.test-dist/src/lib/recording.js";

test("a newly started session invalidates the previous asynchronous session", () => {
  const guard = createSessionGuard();
  const first = guard.begin();
  const second = guard.begin();

  assert.equal(guard.isCurrent(first), false);
  assert.equal(guard.isCurrent(second), true);
});

test("invalidating a session prevents a late microphone permission result from being accepted", () => {
  const guard = createSessionGuard();
  const pendingRequest = guard.begin();

  guard.invalidate();

  assert.equal(guard.isCurrent(pendingRequest), false);
});

test("recorder activity is determined safely from MediaRecorder state", () => {
  assert.equal(isRecorderActive("recording"), true);
  assert.equal(isRecorderActive("paused"), true);
  assert.equal(isRecorderActive("inactive"), false);
  assert.equal(isRecorderActive(undefined), false);
  assert.equal(isRecorderActive(null), false);
});

test("empty and invalid audio chunks are rejected", () => {
  assert.equal(shouldKeepAudioChunk(1), true);
  assert.equal(shouldKeepAudioChunk(1024), true);
  assert.equal(shouldKeepAudioChunk(0), false);
  assert.equal(shouldKeepAudioChunk(-1), false);
  assert.equal(shouldKeepAudioChunk(Number.NaN), false);
  assert.equal(shouldKeepAudioChunk(Number.POSITIVE_INFINITY), false);
});

test("all microphone tracks are stopped even if one track throws", () => {
  const stopped = [];
  stopTracks([
    { stop() { stopped.push("audio"); } },
    { stop() { throw new Error("already stopped"); } },
    { stop() { stopped.push("video"); } },
  ]);

  assert.deepEqual(stopped, ["audio", "video"]);
});
