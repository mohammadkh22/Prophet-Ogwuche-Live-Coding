import { Route, Routes } from "react-router";
import MainLayout from "./layouts/MainLayout";
import InvoicesPage from "./pages/InvoicesPage";

function App() {
  return (
    // <div className="h-screen ">
    //   <h1 className="text-black font-bold">Hello Mohammad</h1>
    // </div>
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route path="/invoices" element={<InvoicesPage />} />
      </Route>
    </Routes>
  );
}

export default App;
