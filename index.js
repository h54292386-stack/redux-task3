import store from "./store.js";
import { increment,decrement } from "./actions.js";

store.subscribe (()=>console.log('Store updated:',store.getState().count));

console.log('Initial state:',store.getState().count);

store.dispatch(increment());
store.dispatch(increment());
store.dispatch(decrement());

