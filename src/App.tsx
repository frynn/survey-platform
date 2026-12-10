import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import SurveyList from "./pages/admin-pages/SurveysList";
import SurveyRunner from "./pages/public-pages/SurveyRunner";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/dashboard/surveys" replace />}
        />
        <Route path="/dashboard/surveys" element={<SurveyList />} />
        <Route path="/survey/:publicId" element={<SurveyRunner />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
