// reducers/index.ts

import { ActionReducerMap } from '@ngrx/store';
import { someReducer } from './demo.reducer';
import { AppState } from './app-state';



export const rootReducer: ActionReducerMap<AppState> = {
  someState: someReducer, // Add your reducers to the root reducer map
  // Add more reducers if you have them
};
