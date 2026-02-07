import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storageSession from "redux-persist/lib/storage/session";
import configReducer from "./slice/config";
import loaderReducer from "./slice/loader";
import loginReducer from "./slice/login";
import snackbarReducer from "./slice/snackbar";
import userReducer from "./slice/user";

const persistConfig = {
  key: "root",
  storage: storageSession,
  whitelist: ["login"], // Only persist login - UI state should be ephemeral
};

const rootReducer = combineReducers({
  config: configReducer,
  login: loginReducer,
  loader: loaderReducer,
  snackbar: snackbarReducer,
  user: userReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // for redux-persist
    }),
});

export const persistor = persistStore(store);
