import type { RootState, AppDispatch } from '../lib/store';
import { updateTaskState } from '../lib/store'
import { useDispatch, useSelector } from 'react-redux';
import Task from './Task';

// TaskList is a "Smart" Component. It doesn't hold its own data; it asks the store for it
// It looks for a Redux Store. To test it you have to fake the environment.

export default function TaskList() {
 
  // We're retrieving our state from the store
  const tasks = useSelector((state: RootState) => {
    const tasksInOrder = [
      ...state.taskbox.tasks.filter((t) => t.state === 'TASK_PINNED'),
      ...state.taskbox.tasks.filter((t) => t.state !== 'TASK_PINNED'),
    ];
    const filteredTasks = tasksInOrder.filter(
      (t) => t.state === 'TASK_INBOX' || t.state === 'TASK_PINNED'
    );
    return filteredTasks;
  });

  // status allows component to decide whether to show loading state or list of tasks
  const { status } = useSelector((state: RootState) => state.taskbox);
  // useDispatch is for writing to the store (useSelector is for reading)
  const dispatch = useDispatch<AppDispatch>();

  const pinTask = (value: string) => {
    // We're dispatching the Pinned event back to our store
    // e.g. telling the store "user clicked pin on task 1"
    dispatch(updateTaskState({ id: value, newTaskState: 'TASK_PINNED' }));
  };

  const archiveTask = (value: string) => {
    // We're dispatching the Archive event back to our store
    dispatch(updateTaskState({ id: value, newTaskState: 'TASK_ARCHIVED' }));
  };

  const LoadingRow = (
    <div className="loading-item">
      <span className="glow-checkbox" />
      <span className="glow-text">
        <span>Loading</span> <span>cool</span> <span>state</span>
      </span>
    </div>
  );

  // loading state
  if (status === "loading") {
    return (
      <div className="list-items" data-testid="loading" key={"loading"}>
        {LoadingRow}
        {LoadingRow}
        {LoadingRow}
        {LoadingRow}
        {LoadingRow}
        {LoadingRow}
      </div>
    );
  }

  // empty state
  if (tasks.length === 0) {
    return (
      <div className="list-items" key={"empty"} data-testid="empty">
        <div className="wrapper-message">
          <span className="icon-check" />
          <p className="title-message">You have no tasks</p>
          <p className="subtitle-message">Sit back and relax</p>
        </div>
      </div>
    );
  }

  // with tasks state
  return (
    <div className="list-items">
      {tasks.map((task) => (
        <Task 
          key={task.id} 
          task={task}
          onPinTask={pinTask}
          onArchiveTask={archiveTask}
        />
      ))}
    </div>
  );
}