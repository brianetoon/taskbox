import type { Meta, StoryObj } from '@storybook/react-vite';
import { Provider } from 'react-redux';
import InboxScreen from './InboxScreen';
import store from '../lib/store';

import { waitFor, waitForElementToBeRemoved } from 'storybook/test';
import { http, HttpResponse } from 'msw';
import { MockStore } from '../lib/Mockstore';
import { MockedState } from '../lib/mockedState';

const meta = {
  component: InboxScreen,
  title: 'InboxScreen',
  // decorators: [(story) => <MockStore taskboxState={MockedState}>{story()}</MockStore>],
  decorators: [(story) => <Provider store={store}>{story()}</Provider>],
  tags: ['autodocs'],
} satisfies Meta<typeof InboxScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

// Using the actual store:

export const Default: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('https://jsonplaceholder.typicode.com/todos?userId=1', () => {
          return HttpResponse.json(MockedState.tasks);
        }),
      ],
    },
  },
  play: async ({ canvas, userEvent }) => {
    // Waits for the component to transition from the loading state
    await waitForElementToBeRemoved(await canvas.findByTestId('loading'));
    // Waits for the component to be updated based on the store
    await waitFor(async () => {
      // Simulates pinning the first task
      await userEvent.click(canvas.getByLabelText('pinTask-1'));
      // Simulates pinning the third task
      await userEvent.click(canvas.getByLabelText('pinTask-3'));
    });
  },
};

export const Error: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('https://jsonplaceholder.typicode.com/todos?userId=1', () => {
          return new HttpResponse(null, {
            status: 403,
          });
        }),
      ],
    },
  },
};

// Using the MockStore:

// export const Default: Story = {
//   parameters: {
//     msw: {
//       handlers: [
//         http.get('https://jsonplaceholder.typicode.com/todos?userId=1', () => {
//           return HttpResponse.json(MockedState.tasks);
//         }),
//       ],
//     },
//   },
// };

// export const Error: Story = {
//   parameters: {
//     msw: {
//       handlers: [
//         http.get('https://jsonplaceholder.typicode.com/todos?userId=1', () => {
//           return new HttpResponse(null, {
//             status: 403,
//           });
//         }),
//       ],
//     },
//   },
// };




// export const Default: Story = {};

// export const Error: Story = {
//   decorators: [
//     (story) => (
//       <MockStore
//         taskboxState={{
//           ...MockedState,
//           status: 'failed',
//           error: 'Something went wrong',
//         }}
//       >
//         {story()}
//       </MockStore>
//     ),
//   ],
// };