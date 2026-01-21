import { Provider } from 'react-redux';
import { configureStore, createSlice } from '@reduxjs/toolkit';
import { TaskBoxState } from '../interfaces';

interface MockstoreProps {
  taskboxState: TaskBoxState;
  children: React.ReactNode;
}

// A super-simple mock of a redux store 
// This is a throwaway mini-store just for Storybook
// Without it, Storybook will crash due to no provider for useSelector & useDispatch

export const MockStore = ({ taskboxState, children }: MockstoreProps) => (
  <Provider
    store={configureStore({
      reducer: {
        taskbox: createSlice({
          name: "taskbox",
          initialState: taskboxState,
          reducers: {
            updateTaskState: (state, action) => {
              const { id, newTaskState } = action.payload;
              const task = state.tasks.findIndex((t) => t.id === id);
              if (task >= 0) {
                state.tasks[task].state = newTaskState;
              }
            },
          },
        }).reducer,
      },
    })}
  >
    {children}
  </Provider>
)