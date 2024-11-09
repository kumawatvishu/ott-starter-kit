import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "./routes";
import { createDatabase, database } from "./utils/faker-db-generation";
import { AppProvider } from "./providers/AppProvider";

const router = createBrowserRouter(routes);
createDatabase();
function App() {
  console.log(database);
  return (
    <AppProvider>
      <RouterProvider router={router}>
        <div>Hello world!</div>
      </RouterProvider>
    </AppProvider>
  );
}

export default App;
