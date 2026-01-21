import type { Meta, StoryObj } from '@storybook/react-vite';
import { TaskData } from '../interfaces';
import { MockStore } from '../lib/Mockstore';
import { MockedState } from '../lib/mockState';
import { TaskBoxState } from '../interfaces';
import TaskList from './TaskList';
import * as TaskStories from './Task.stories';

// This file is where you prove the TaskList UI works without running the whole app
// By passing different taskboxState props into the Mockstore (e.g. status 'loading')
// you can instantly toggle between different UI states in Storybook

// A super-simple mock of the state of the store
// export const MockedState: TaskBoxState = {
//   tasks: [
//     { ...TaskStories.Default.args.task, id: '1', title: 'Task 1' },
//     { ...TaskStories.Default.args.task, id: '2', title: 'Task 2' },
//     { ...TaskStories.Default.args.task, id: '3', title: 'Task 3' },
//     { ...TaskStories.Default.args.task, id: '4', title: 'Task 4' },
//     { ...TaskStories.Default.args.task, id: '5', title: 'Task 5' },
//     { ...TaskStories.Default.args.task, id: '6', title: 'Task 6' },
//   ] as TaskData[],
//   status: 'idle',
//   error: null,
// };

const meta = {
  component: TaskList,
  title: 'TaskList',
  decorators: [(story) => <div style={{ margin: '3rem' }}>{story()}</div>],
  tags: ['autodocs'],
  excludeStories: /.*MockedState$/,
} satisfies Meta<typeof TaskList>;

export default meta;
type Story = StoryObj<typeof meta>;

// Decorators are a way to wrap a story in extra code - like a picture frame

export const Default: Story = {
  // story() represents the TaskList component
  // This is then passed as children into the Mockstore component
  // decorator says: "before you render TaskList wrap it inside Mockstore w/ MockedState data"
  decorators: [
    (story) => <MockStore taskboxState={MockedState}>{story()}</MockStore>,
  ],
};

// export const Default: Story = {
//     args: {
//     // Shaping the stories through args composition.
//     // The data was inherited from the Default story in Task.stories.tsx.
//     tasks: [
//       { ...TaskStories.Default.args.task, id: '1', title: 'Task 1' },
//       { ...TaskStories.Default.args.task, id: '2', title: 'Task 2' },
//       { ...TaskStories.Default.args.task, id: '3', title: 'Task 3' },
//       { ...TaskStories.Default.args.task, id: '4', title: 'Task 4' },
//       { ...TaskStories.Default.args.task, id: '5', title: 'Task 5' },
//       { ...TaskStories.Default.args.task, id: '6', title: 'Task 6' },
//     ],
//   },
// };

export const WithPinnedTasks: Story = {
  decorators: [
    (story) => {
      const pinnedtasks: TaskData[] = [
        ...MockedState.tasks.slice(0, 5),
        { id: '6', title: 'Task 6 (pinned)', state: 'TASK_PINNED' },
      ];

      return (
        <MockStore
          taskboxState={{
            ...MockedState,
            tasks: pinnedtasks,
          }}
        >
          {story()}
        </MockStore>
      );
    },
  ],
};

// export const WithPinnedTasks: Story = {
//   args: {
//     tasks: [
//       ...Default.args.tasks.slice(0, 5),
//       { id: '6', title: 'Task 6 (pinned)', state: 'TASK_PINNED' },
//     ],
//   },
// };

export const Loading: Story = {
  decorators: [
    (story) => (
      <MockStore
        taskboxState={{
          ...MockedState,
          status: 'loading',
        }}
      >
        {story()}
      </MockStore>
    ),
  ],
};

// export const Loading: Story = {
//   args: {
//     tasks: [],
//     loading: true,
//   },
// };

export const Empty: Story = {
  decorators: [
    (story) => (
      <MockStore
        taskboxState={{
          ...MockedState,
          tasks: [],
        }}
      >
        {story()}
      </MockStore>
    ),
  ],
};

// export const Empty: Story = {
//   args: {
//     // Shaping the stories through args composition.
//     // Inherited data coming from the Loading story.
//     ...Loading.args,
//     loading: false,
//   },
// };
