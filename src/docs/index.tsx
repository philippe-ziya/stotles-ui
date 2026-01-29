// Documentation app with routing

import { BrowserRouter, Routes, Route } from "react-router-dom";
import DocsLayout from "./components/DocsLayout";
import Introduction from "./pages/Introduction";
import AlertDocs from "./pages/AlertDocs";
import AvatarDocs from "./pages/AvatarDocs";
import BadgeDocs from "./pages/BadgeDocs";
import ButtonDocs from "./pages/ButtonDocs";
import CardDocs from "./pages/CardDocs";
import ColorsDocs from "./pages/ColorsDocs";
import DatePickerDocs from "./pages/DatePickerDocs";
import ModalDocs from "./pages/ModalDocs";
import SelectDocs from "./pages/SelectDocs";
import StageTagDocs from "./pages/StageTagDocs";
import TabsDocs from "./pages/TabsDocs";
import TextInputDocs from "./pages/TextInputDocs";

function DocsApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DocsLayout />}>
          <Route path="/" element={<Introduction />} />
          <Route path="/colors" element={<ColorsDocs />} />
          <Route path="/alert" element={<AlertDocs />} />
          <Route path="/avatar" element={<AvatarDocs />} />
          <Route path="/badge" element={<BadgeDocs />} />
          <Route path="/button" element={<ButtonDocs />} />
          <Route path="/card" element={<CardDocs />} />
          <Route path="/date-picker" element={<DatePickerDocs />} />
          <Route path="/modal" element={<ModalDocs />} />
          <Route path="/select" element={<SelectDocs />} />
          <Route path="/stage-tag" element={<StageTagDocs />} />
          <Route path="/tabs" element={<TabsDocs />} />
          <Route path="/text-input" element={<TextInputDocs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default DocsApp;
