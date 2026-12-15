export interface StoppableTrack {
  stop(): void;
}

export function stopTracks(tracks: Iterable<StoppableTrack>): void {
  for (const track of tracks) {
    try {
      track.stop();
    } catch {
      // A browser may report a track as already stopped.
    }
  }
}

export function isRecorderActive(state: string | null | undefined): boolean {
  return Boolean(state && state !== "inactive");
}

export function shouldKeepAudioChunk(size: number): boolean {
  return Number.isFinite(size) && size > 0;
}

export interface SessionGuard {
  begin(): number;
  isCurrent(token: number): boolean;
  invalidate(): void;
}

export function createSessionGuard(): SessionGuard {
  let generation = 0;

  return {
    begin() {
      generation += 1;
      return generation;
    },
    isCurrent(token) {
      return token === generation;
    },
    invalidate() {
      generation += 1;
    },
  };
}
