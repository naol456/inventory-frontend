import ReportsPage from './pages/ReportsPage';
import StockInOutPage from './pages/StockInOutPage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ProductListPage from './pages/ProductListPage'; // ← Make sure this file exists
import CategoryListPage from './pages/CategoryListPage';
function App() {
  return (
    <Router>
      <Routes>
         

        {/* Home / Login */}
        <Route path="/" element={<LoginPage />} />

        {/* Dashboard (after login) */}
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* Product List page */}
        <Route path="/products" element={<ProductListPage />} />
        <Route path="/categories" element={<CategoryListPage />} />
        <Route path="/stock" element={<StockInOutPage />} />
        <Route path="/reports" element={<ReportsPage />} />

        {/* Add more pages here later */}
        {/* <Route path="/categories" element={<CategoryListPage />} /> */}
        {/* <Route path="/stock" element={<StockPage />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
