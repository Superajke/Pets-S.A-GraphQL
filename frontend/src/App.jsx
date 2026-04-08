import RoutesPG from "./routes/RoutesPG";
import Sidebar from "./components/Sidebar";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <main>
      <section className="content">
        <Sidebar />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "var(--background-color-dark)",
              color: "var(--primary-color)",
              borderRadius: "10px",
            },
          }}
        />
        <section className="each_page">
          <RoutesPG />
        </section>
      </section>
    </main>
  );
}

export default App;
