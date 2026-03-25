export default function Navbar({ toggleSidebar }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        {/* Toggle button for sidebar */}
        <button className="btn btn-dark me-3" onClick={toggleSidebar}>
          <i className="bi bi-list fs-4"></i>
        </button>

        <a className="navbar-brand" href="/dashboard">Inventory System</a>

        <div className="ms-auto">
          <button className="btn btn-outline-light">
            <i className="bi bi-person-circle me-2"></i>
            
          </button>
        </div>
      </div>
    </nav>
  );
}