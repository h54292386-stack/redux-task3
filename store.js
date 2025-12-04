import { createStore,applyMiddleware,compose } from "redux";
import { composeWithDevTools } from "@redux-devtools/extension";
import counterReducer from "./reducer.js";

const loggerMiddleware = store => next => action => {
    console.log('Dispatching action:',action.type);
    console.log('State before action:',store.getState());
    const result = next(action)
    console.log('State after action:',store.getState());
    return result;
}

const middlewareEnhancer = applyMiddleware(loggerMiddleware);

const composedEnhancers = composeWithDevTools(middlewareEnhancer);

const store = createStore(
    counterReducer,
    composedEnhancers
);

export default store;