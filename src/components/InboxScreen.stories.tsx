import type { Meta, StoryObj } from '@storybook/react-vite';
import { Provider } from 'react-redux';
import InboxScreen from './InboxScreen';
import store from '../lib/store';

import { MockStore } from '../lib/Mockstore';
import { MockedState } from '../lib/mockedState';

const meta = {
  component: InboxScreen,
  title: 'InboxScreen',
  decorators: [(story) => <Provider store={store}>{story()}</Provider>],
  tags: ['autodocs'],
} satisfies Meta<typeof InboxScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// export const Error: Story = {};

export const Error: Story = {
  decorators: [
    (story) => (
      <MockStore
        taskboxState={{
          ...MockedState,
          status: 'failed',
          error: 'Something went wrong',
        }}
      >
        {story()}
      </MockStore>
    ),
  ],
};