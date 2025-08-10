// actions/some.actions.ts

import { createAction, props } from '@ngrx/store';

// Define the action type and payload (if any)
export const someAction = createAction('[Some Component] Some Action', props<{ payload: any }>());
