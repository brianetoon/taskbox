export interface TaskData {
  id: string,
  title: string,
  state: 'TASK_ARCHIVED' | 'TASK_INBOX' | 'TASK_PINNED'
};

export interface TaskBoxState {
  tasks: TaskData[];
  status: 'idle' | 'loading' | 'failed' | 'succeeded';
  error: string | null;
};