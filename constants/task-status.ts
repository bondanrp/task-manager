export const TASK_STATUS = {
  TODO: "todo",
  IN_PROGRESS: "in progress",
  DONE: "done",
} as const;

export type TaskStatus = (typeof TASK_STATUS)[keyof typeof TASK_STATUS];
export const TASK_STATUS_LIST = Object.values(TASK_STATUS);

export const TASK_STATUS_BADGE_VARIANT: Record<
  TaskStatus,
  "secondary" | "info" | "success"
> = {
  [TASK_STATUS.TODO]: "secondary",
  [TASK_STATUS.IN_PROGRESS]: "info",
  [TASK_STATUS.DONE]: "success",
};

export function getBadgeVariant(status: TaskStatus | string) {
  return TASK_STATUS_BADGE_VARIANT[status as TaskStatus] || "default";
}
