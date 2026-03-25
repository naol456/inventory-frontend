import { useState } from 'react';
import { Modal, Button, Form, Table, InputGroup, FormControl } from 'react-bootstrap';
import { PencilFill, TrashFill, PlusLg } from 'react-bootstrap-icons';

// Fake initial categories (replace with API later)
const initialCategories = [
  { id: 1, name: 'Electronics', description: 'Gadgets and devices', productCount: 45 },
  { id: 2, name: 'Accessories', description: 'Cables, mice, keyboards', productCount: 28 },
  { id: 3, name: 'Furniture', description: 'Chairs, desks, tables', productCount: 12 },
  { id: 4, name: 'Stationery', description: 'Notebooks, pens, paper', productCount: 65 },
  { id: 5, name: 'Tools', description: 'Hardware and maintenance tools', productCount: 19 },
];

export default function CategoryListPage() {
  const [categories, setCategories] = useState(initialCategories);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [newCategory, setNewCategory] = useState({
    name: '',
    description: '',
  });

  // Delete confirmation modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);

  // Filter categories by search
  const filteredCategories = categories.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCategory(prev => ({ ...prev, [name]: value }));
  };

  // Open modal for Add or Edit
  const openModal = (category = null) => {
    if (category) {
      setIsEditMode(true);
      setSelectedCategory(category);
      setNewCategory({
        name: category.name,
        description: category.description,
      });
    } else {
      setIsEditMode(false);
      setSelectedCategory(null);
      setNewCategory({ name: '', description: '' });
    }
    setShowModal(true);
  };

  // Save (Add or Edit)
  const handleSave = (e) => {
    e.preventDefault();
    if (!newCategory.name) {
      alert('Category Name is required');
      return;
    }

    const categoryData = {
      name: newCategory.name,
      description: newCategory.description,
      productCount: isEditMode ? selectedCategory.productCount : 0, // New categories start with 0
    };

    if (isEditMode) {
      // Edit existing
      const updated = categories.map(c =>
        c.id === selectedCategory.id ? { ...c, ...categoryData } : c
      );
      setCategories(updated);
    } else {
      // Add new
      const newItem = {
        id: categories.length + 1,
        ...categoryData,
      };
      setCategories([...categories, newItem]);
    }

    setShowModal(false);
  };

  // Delete confirmation
  const openDelete = (category) => {
    setCategoryToDelete(category);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    const updated = categories.filter(c => c.id !== categoryToDelete.id);
    setCategories(updated);
    setShowDeleteModal(false);
    setCategoryToDelete(null);
  };

  return (
    <div className="container-fluid py-4 bg-light">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <h2 className="mb-0 fw-bold text-dark">Category Management</h2>
        <button className="btn btn-success" onClick={() => openModal()}>
          <PlusLg className="me-2" /> Add New Category
        </button>
      </div>

      {/* Search */}
      <div className="mb-4">
        <InputGroup>
          <InputGroup.Text>
            <i className="bi bi-search"></i>
          </InputGroup.Text>
          <FormControl
            placeholder="Search by name or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </InputGroup>
      </div>

      {/* Table */}
      <div className="card shadow border-0">
        <div className="card-body p-0">
          <div className="table-responsive">
            <Table hover striped className="mb-0">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Category Name</th>
                  <th>Description</th>
                  <th>Products</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCategories.length > 0 ? (
                  filteredCategories.map(category => (
                    <tr key={category.id}>
                      <td>{category.id}</td>
                      <td className="fw-medium">{category.name}</td>
                      <td>{category.description || '-'}</td>
                      <td>{category.productCount}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-primary me-2"
                          onClick={() => openModal(category)}
                        >
                          <PencilFill />
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => openDelete(category)}
                        >
                          <TrashFill />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-4 text-muted">
                      No categories found
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered size="md">
        <Modal.Header closeButton>
          <Modal.Title>{isEditMode ? 'Edit Category' : 'Add New Category'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSave}>
            <Form.Group className="mb-3">
              <Form.Label>Category Name *</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={newCategory.name}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={newCategory.description}
                onChange={handleInputChange}
              />
            </Form.Group>

            <div className="d-grid gap-2 mt-4">
              <Button variant="primary" type="submit" size="lg">
                {isEditMode ? 'Save Changes' : 'Add Category'}
              </Button>
              <Button variant="outline-secondary" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete <strong>{categoryToDelete?.name}</strong>?
          <p className="text-muted mt-2">This will not delete products in this category.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}