export interface ServerToClientEvents {
  roomStateUpdate: (state: unknown) => void;
  questionStart: (question: unknown) => void;
  questionEnd: (results: unknown) => void;
  gameEnd: (finalResults: unknown) => void;
  participantJoined: (participant: unknown) => void;
  participantLeft: (participantId: string) => void;
  timerTick: (secondsLeft: number) => void;
}

export interface ClientToServerEvents {
  joinRoom: (data: { code: string; name: string }, cb: (res: unknown) => void) => void;
  submitAnswer: (data: { answerId: string }, cb: (res: unknown) => void) => void;
  startGame: (cb: (res: unknown) => void) => void;
  nextQuestion: (cb: (res: unknown) => void) => void;
}
