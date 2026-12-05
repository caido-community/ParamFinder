import {
  MiningSessionPhase,
  MiningSessionState,
  type SessionDescriptor,
} from "shared";

export type SessionStats = {
  requestsSent: number;
  parametersTested: number;
  findings: number;
  remaining: number;
  progress: number;
};

export type StatusTone = "info" | "warning" | "success" | "danger" | "neutral";

export type StateMeta = {
  label: string;
  tone: StatusTone;
};

export type SessionCapabilities = {
  isRunning: boolean;
  isPaused: boolean;
  canCancel: boolean;
  canRerun: boolean;
};

export const statusToneClasses: Record<StatusTone, string> = {
  info: "bg-fill-info",
  warning: "bg-fill-warn",
  success: "bg-fill-success",
  danger: "bg-fill-danger",
  neutral: "bg-fill-neutral",
};

export function getSessionCapabilities(
  session: SessionDescriptor | undefined,
): SessionCapabilities {
  const isRunning =
    session?.state === MiningSessionState.Running ||
    session?.state === MiningSessionState.Learning;
  const isPaused = session?.state === MiningSessionState.Paused;
  const canRerun =
    session !== undefined &&
    session.rerun !== undefined &&
    (session.state === MiningSessionState.Completed ||
      session.state === MiningSessionState.Canceled ||
      session.state === MiningSessionState.Error ||
      session.state === MiningSessionState.Timeout);

  return {
    isRunning,
    isPaused,
    canCancel: isRunning || isPaused,
    canRerun,
  };
}

export function getSessionStats(
  session: SessionDescriptor | undefined,
): SessionStats | undefined {
  if (session === undefined) {
    return undefined;
  }

  const inLearning = session.phase === MiningSessionPhase.Learning;
  const total = inLearning
    ? session.totalLearnRequests
    : session.totalParametersAmount;
  const rawCurrent = inLearning ? session.requestsSent : session.parametersSent;
  const current = total > 0 ? Math.min(rawCurrent, total) : rawCurrent;
  const progress = total > 0 ? (current / total) * 100 : 0;
  const remaining = total > 0 ? Math.max(total - current, 0) : 0;

  return {
    requestsSent: session.requestsSent,
    parametersTested: session.parametersSent,
    findings: session.findingsCount,
    remaining,
    progress,
  };
}

export function getSessionStateMeta(
  state: SessionDescriptor["state"] | undefined,
): StateMeta {
  switch (state) {
    case MiningSessionState.Running:
      return { label: "Running", tone: "info" };
    case MiningSessionState.Learning:
      return { label: "Learning", tone: "info" };
    case MiningSessionState.Paused:
      return { label: "Paused", tone: "neutral" };
    case MiningSessionState.Completed:
      return { label: "Completed", tone: "success" };
    case MiningSessionState.Error:
      return { label: "Errored", tone: "danger" };
    case MiningSessionState.Timeout:
      return { label: "Timeout", tone: "danger" };
    case MiningSessionState.Canceled:
      return { label: "Canceled", tone: "danger" };
    case MiningSessionState.Pending:
      return { label: "Pending", tone: "neutral" };
    default:
      return { label: "Unknown", tone: "neutral" };
  }
}

export function getSessionStateTitle(session: SessionDescriptor): string {
  const label = getSessionStateMeta(session.state).label;
  return session.error === undefined
    ? label
    : `${label}: ${session.error.message}`;
}
