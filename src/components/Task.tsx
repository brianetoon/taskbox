import { TaskData } from '../interfaces';

// Task is a "Dumb" Component 
// You pass it a task, it renders it. Easy to test.

interface TaskProps {
  task: TaskData,
  onArchiveTask: (id: string) => void,
  onPinTask: (id: string) => void
}

export default function Task({
  task: { id, title, state },
  onArchiveTask,
  onPinTask,
}: TaskProps) {
  return (
    <div className={`list-item ${state}`}>
      {/* checkbox */}
      <label
        htmlFor={`archiveTask-${id}`}
        aria-label={`archiveTask-${id}`}
        className="checkbox"
      >
        <input
          type="checkbox"
          disabled={true}
          name="checked"
          id={`archiveTask-${id}`}
          checked={state === "TASK_ARCHIVED"}
        />
        <span className="checkbox-custom" onClick={() => onArchiveTask(id)} />
      </label>

      {/* task title */}
      <label 
        htmlFor={`title-${id}`} 
        aria-label={title} 
        className="title"
      >
        <input
          type="text"
          value={title}
          readOnly={true}
          name="title"
          id={`title-${id}`}
          placeholder="Input title"
          style={{ backgroundColor: '#a2ffc7' }}
        />
      </label>

      {/* pin button */}
      {state !== "TASK_ARCHIVED" && (
        <button
          className="pin-button"
          onClick={() => onPinTask(id)}
          id={`pinTask-${id}`}
          aria-label={`pinTask-${id}`}
          key={`pinTask-${id}`}
        >
          <span className={`icon-star`} />
        </button>
      )}
    </div>
  );
}