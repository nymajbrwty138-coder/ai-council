import { create } from "zustand";
import { MEMBERS, type MemberSeed } from "./data";

export type Stage =
  | "idle"
  | "framing"
  | "proposing"
  | "debating"
  | "voting"
  | "synthesizing"
  | "complete";

export type LiveMember = MemberSeed & {
  status: "queued" | "thinking" | "responded";
  revealed: boolean;
};

type CouncilState = {
  stage: Stage;
  consensus: number;
  brief: string | null;
  running: boolean;
  members: LiveMember[];
  log: string[];
  start: () => void;
  reset: () => void;
};

const STAGE_ORDER: Stage[] = [
  "framing",
  "proposing",
  "debating",
  "voting",
  "synthesizing",
  "complete",
];

let timers: number[] = [];

function clearTimers() {
  timers.forEach((id) => window.clearTimeout(id));
  timers = [];
}

function seedMembers(): LiveMember[] {
  return MEMBERS.map((m) => ({ ...m, status: "queued", revealed: false }));
}

export const useCouncil = create<CouncilState>((set, get) => ({
  stage: "idle",
  consensus: 0,
  brief: null,
  running: false,
  members: seedMembers(),
  log: [],
  reset: () => {
    clearTimers();
    set({
      stage: "idle",
      consensus: 0,
      brief: null,
      running: false,
      members: seedMembers(),
      log: [],
    });
  },
  start: () => {
    if (get().running) return;
    clearTimers();
    set({
      running: true,
      stage: "framing",
      consensus: 0,
      brief: null,
      members: seedMembers(),
      log: ["Chair framed the objective and constraints."],
    });

    STAGE_ORDER.forEach((stage, index) => {
      const id = window.setTimeout(() => {
        if (stage === "proposing") {
          set((s) => ({
            stage,
            log: [...s.log, "Members are writing first positions."],
            members: s.members.map((m, i) =>
              i < 3 ? { ...m, status: "thinking" } : m,
            ),
          }));
          MEMBERS.forEach((_, i) => {
            const reveal = window.setTimeout(() => {
              set((s) => ({
                members: s.members.map((member, idx) =>
                  idx === i ? { ...member, status: "responded", revealed: true } : member,
                ),
              }));
            }, 400 + i * 350);
            timers.push(reveal);
          });
        } else if (stage === "debating") {
          set((s) => ({
            stage,
            log: [...s.log, "Anti-echo critiques posted between distant positions."],
          }));
        } else if (stage === "voting") {
          set((s) => ({
            stage,
            consensus: 62,
            log: [...s.log, "Votes recorded. Agreement is rising."],
          }));
        } else if (stage === "synthesizing") {
          set((s) => ({
            stage,
            consensus: 84,
            log: [...s.log, "Chair is writing the brief. Dissent is preserved."],
          }));
        } else if (stage === "complete") {
          set((s) => ({
            stage,
            running: false,
            consensus: 84,
            brief:
              "Recommend a staged mid-market launch: hybrid pricing, a five-partner pilot, and a public dissent record. Do not auto-contact customers. Risk is low if the human gate stays on.",
            log: [...s.log, "Session complete. Consensus 84 — strong alignment."],
          }));
        } else {
          set({ stage });
        }
      }, 700 + index * 1100);
      timers.push(id);
    });
  },
}));
