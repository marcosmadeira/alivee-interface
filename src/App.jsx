import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import UploadPage from './pages/Upload';
import CompaniesPage from './pages/Companies';
import FilesPage from './pages/Files';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="upload" element={<UploadPage />} />
                    <Route path="companies" element={<CompaniesPage />} />
                    <Route path="files" element={<FilesPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
