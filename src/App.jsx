import { RouterProvider } from "react-router-dom";
import { router } from "@routes/router";
import { ToastContainer } from "react-toastify";
import { store, persistor } from "@app/store";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { useSelector } from "react-redux";
import "react-toastify/dist/ReactToastify.css";

function AppContent() {
  const theme = useSelector((state) => state.ui.theme);
  const appClass =
    theme === "dark"
      ? "app bg-dark text-light min-vh-100"
      : "app bg-light text-dark min-vh-100";

  return (
    <div className={appClass}>
      <RouterProvider router={router} />
      <ToastContainer position="bottom-right" autoClose={2000} />
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppContent />
      </PersistGate>
    </Provider>
  );
}

export default App;
