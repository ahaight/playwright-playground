import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { FormsPage } from './features/forms/FormsPage'
import { DragDropPage } from './features/drag-drop/DragDropPage'
import { WizardPage } from './features/wizard/WizardPage'
import { ModalsPage } from './features/modals/ModalsPage'
import { DataTablePage } from './features/table/DataTablePage'
import { UploadPage } from './features/upload/UploadPage'
import { ToastsPage } from './features/toasts/ToastsPage'
import { TabsAccordionsPage } from './features/tabs-accordions/TabsAccordionsPage'
import { DatePickerPage } from './features/date-picker/DatePickerPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/forms" element={<FormsPage />} />
        <Route path="/drag-drop" element={<DragDropPage />} />
        <Route path="/wizard" element={<WizardPage />} />
        <Route path="/modals" element={<ModalsPage />} />
        <Route path="/table" element={<DataTablePage />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/toasts" element={<ToastsPage />} />
        <Route path="/tabs-accordions" element={<TabsAccordionsPage />} />
        <Route path="/date-picker" element={<DatePickerPage />} />
      </Route>
    </Routes>
  )
}
