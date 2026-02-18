import { configureStore  , combineReducers} from '@reduxjs/toolkit'
import {persistReducer , persistStore}  from 'redux-persist'
import storage  from 'redux-persist/lib/storage'
import counterSlice from '../features/counter/counterSlice'
import todoSlice from '../features/todo/todoSlice'


const rootReducer = combineReducers({
    todoCards : todoSlice,
    counter:counterSlice
})
 
const persistConfig =  ({
  key: "root",
  storage ,
  version:1
})

const persistedReducer = persistReducer( persistConfig , rootReducer) 

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: false
  })
})

export const persistor = persistStore(store)