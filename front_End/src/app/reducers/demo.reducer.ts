// reducers/some.reducer.ts

import { createReducer, on } from '@ngrx/store';
import { someAction } from './action/some.action';


export const initialState = {
  // Define your initial state here
  // For example:
  data: null,
};

export const someReducer = createReducer(
  initialState,
  on(someAction, (state, { payload }) => {
    return { ...state, data: payload }; // Handle the action and return the new state
  })
);
