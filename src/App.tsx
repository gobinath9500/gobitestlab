import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from '@/components/AppLayout';
import { AuthProvider } from '@/context/AuthContext';
import Dashboard from '@/pages/Dashboard';
import About from '@/pages/About';
import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';
import ForgotPassword from '@/pages/auth/ForgotPassword';
import Welcome from '@/pages/auth/Welcome';
import FormValidationLab from '@/pages/labs/FormValidationLab';
import PopupModalLab from '@/pages/labs/PopupModalLab';
import TablesPaginationLab from '@/pages/labs/TablesPaginationLab';
import FileUploadLab from '@/pages/labs/FileUploadLab';
import EcommerceLab from '@/pages/labs/EcommerceLab';
import DateTimeLab from '@/pages/labs/DateTimeLab';
import SearchDropdownLab from '@/pages/labs/SearchDropdownLab';
import InteractiveElementsLab from '@/pages/labs/InteractiveElementsLab';
import ApiTestingLab from '@/pages/labs/ApiTestingLab';

export default function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/about" element={<About />} />
            <Route path="/authentication-lab/login" element={<Login />} />
            <Route path="/authentication-lab/register" element={<Register />} />
            <Route path="/authentication-lab/forgot-password" element={<ForgotPassword />} />
            <Route path="/authentication-lab/welcome" element={<Welcome />} />
            <Route path="/authentication-lab" element={<Navigate to="/authentication-lab/login" replace />} />
            <Route path="/form-validation-lab" element={<FormValidationLab />} />
            <Route path="/popup-modal-lab" element={<PopupModalLab />} />
            <Route path="/tables-pagination-lab" element={<TablesPaginationLab />} />
            <Route path="/file-upload-lab" element={<FileUploadLab />} />
            <Route path="/ecommerce-lab" element={<EcommerceLab />} />
            <Route path="/date-time-lab" element={<DateTimeLab />} />
            <Route path="/search-dropdown-lab" element={<SearchDropdownLab />} />
            <Route path="/interactive-elements-lab" element={<InteractiveElementsLab />} />
            <Route path="/api-testing-lab" element={<ApiTestingLab />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
}
