import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "@features/ui/uiSlice";
import {persistStore, persistReducer} from "redux-persist";
import storage from "redux-persist/lib/storage";

const uiPersistConfig = {
  key: "ui",
  storage,
  whitelist: ["theme"],
};

const persistedUiReducer = persistReducer(uiPersistConfig, uiReducer);

export const store = configureStore({
    reducer: {
        ui: persistedUiReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

export const persistor = persistStore(store);