import { NavLink } from 'react-router-dom';

export default function Sidebar({ isOpen, toggle }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && window.innerWidth < 992 && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          style={{ zIndex: 998 }}
          onClick={toggle}
        />
      )}

      {/* Sidebar */}
      <div
        className={`bg-dark text-white position-fixed h-100 d-flex flex-column shadow-lg`}
        style={{
          width: isOpen ? '280px' : '0',
          zIndex: 999,
          transition: 'width 0.3s ease',
          overflowY: 'auto',
          left: 0,
        }}
      >
        {/* Header */}
        <div className="p-3 d-flex justify-content-between align-items-center border-bottom border-secondary">
          <h5 className="mb-0 fw-bold">Inventory System</h5>
          <button className="btn btn-sm btn-outline-light d-lg-none" onClick={toggle}>
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-grow-1 p-3">
          <ul className="nav flex-column gap-2">
            <li className="nav-item">
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `nav-link text-white rounded px-3 py-2 d-flex align-items-center ${isActive ? 'bg-primary fw-bold' : 'hover-bg-dark'}`
                }
                onClick={() => window.innerWidth < 992 && toggle()}
              >
                <i className="bi bi-speedometer2 me-2 fs-5"></i>
                Dashboard
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `nav-link text-white rounded px-3 py-2 d-flex align-items-center ${isActive ? 'bg-primary fw-bold' : 'hover-bg-dark'}`
                }
                onClick={() => window.innerWidth < 992 && toggle()}
              >
                <i className="bi bi-box-seam me-2 fs-5"></i>
                Products
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/categories"
                className={({ isActive }) =>
                  `nav-link text-white rounded px-3 py-2 d-flex align-items-center ${isActive ? 'bg-primary fw-bold' : 'hover-bg-dark'}`
                }
                onClick={() => window.innerWidth < 992 && toggle()}
              >
                <i className="bi bi-tags me-2 fs-5"></i>
                Categories
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/stock"
                className={({ isActive }) =>
                  `nav-link text-white rounded px-3 py-2 d-flex align-items-center ${isActive ? 'bg-primary fw-bold' : 'hover-bg-dark'}`
                }
                onClick={() => window.innerWidth < 992 && toggle()}
              >
                <i className="bi bi-arrow-left-right me-2 fs-5"></i>
                Stock In/Out
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/reports"
                className={({ isActive }) =>
                  `nav-link text-white rounded px-3 py-2 d-flex align-items-center ${isActive ? 'bg-primary fw-bold' : 'hover-bg-dark'}`
                }
                onClick={() => window.innerWidth < 992 && toggle()}
              >
                <i className="bi bi-graph-up me-2 fs-5"></i>
                Reports
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Logout */}
        <div className="p-3 border-top border-secondary mt-auto">
          <button className="btn btn-outline-danger w-100">
            <i className="bi bi-box-arrow-right me-2"></i>
            Logout
          </button>
        </div>
      </div>
    </>
  );
}