import { useState } from 'react';
import { Modal, Button, Form, Table, InputGroup, FormControl } from 'react-bootstrap';
import { PencilFill, TrashFill, PlusLg } from 'react-bootstrap-icons';

// Fake products with image URLs (use your own or API later)
const initialProducts = [
  { 
    id: 1, 
    name: 'Laptop Dell XPS 13', 
    category: 'Electronics', 
    stock: 48, 
    price: 1200, 
    status: 'In Stock',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100' 
  },
  { 
    id: 2, 
    name: 'Wireless Mouse Logitech', 
    category: 'Accessories', 
    stock: 3, 
    price: 35, 
    status: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39d7?w=100' 
  },
  { 
    id: 3, 
    name: 'USB-C Cable 2m', 
    category: 'Accessories', 
    stock: 0, 
    price: 8, 
    status: 'Out of Stock',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=100' 
  },
  { 
    id: 4, 
    name: 'Ergonomic Office Chair', 
    category: 'Furniture', 
    stock: 15, 
    price: 150, 
    status: 'In Stock',
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=100' 
  },
  { 
    id: 5, 
    name: 'A4 Notebook 100 pages', 
    category: 'Stationery', 
    stock: 120, 
    price: 5, 
    status: 'In Stock',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=100' 
  },
];

export default function ProductListPage() {
  const [products, setProducts] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    stock: '',
    price: '',
    image: '',
  });

  // Delete confirmation
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  // Filter products
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: value }));
  };

  // Open modal for Add or Edit
  const openModal = (product = null) => {
    if (product) {
      setIsEditMode(true);
      setSelectedProduct(product);
      setNewProduct({
        name: product.name,
        category: product.category,
        stock: product.stock.toString(),
        price: product.price.toString(),
        image: product.image || '',
      });
    } else {
      setIsEditMode(false);
      setSelectedProduct(null);
      setNewProduct({ name: '', category: '', stock: '', price: '', image: '' });
    }
    setShowModal(true);
  };

  // Save (Add or Edit)
  const handleSave = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.category) {
      alert('Name and Category are required');
      return;
    }

    const productData = {
      name: newProduct.name,
      category: newProduct.category,
      stock: parseInt(newProduct.stock) || 0,
      price: parseFloat(newProduct.price) || 0,
      status: parseInt(newProduct.stock) > 10 ? 'In Stock' : parseInt(newProduct.stock) > 0 ? 'Low Stock' : 'Out of Stock',
      image: newProduct.image || 'https://via.placeholder.com/100', // fallback image
    };

    if (isEditMode) {
      const updated = products.map(p =>
        p.id === selectedProduct.id ? { ...p, ...productData } : p
      );
      setProducts(updated);
    } else {
      const newItem = {
        id: products.length + 1,
        ...productData,
      };
      setProducts([...products, newItem]);
    }

    setShowModal(false);
  };

  // Delete
  const openDelete = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    const updated = products.filter(p => p.id !== productToDelete.id);
    setProducts(updated);
    setShowDeleteModal(false);
    setProductToDelete(null);
  };

  return (
    <div className="container-fluid py-4 bg-light">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <h2 className="mb-0 fw-bold text-dark">Product Management</h2>
        <button className="btn btn-success" onClick={() => openModal()}>
          <PlusLg className="me-2" /> Add Product
        </button>
      </div>

      {/* Search */}
      <div className="mb-4">
        <InputGroup>
          <InputGroup.Text>
            <i className="bi bi-search"></i>
          </InputGroup.Text>
          <FormControl
            placeholder="Search by name or category..."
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
                  <th>Image</th>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Stock</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map(product => (
                    <tr key={product.id}>
                      <td>
                        <img
                          src={product.image}
                          alt={product.name}
                          style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '6px' }}
                          onClick={() => window.open(product.image, '_blank')}
                          className="cursor-pointer"
                        />
                      </td>
                      <td>{product.id}</td>
                      <td className="fw-medium">{product.name}</td>
                      <td>{product.category}</td>
                      <td className={product.stock === 0 ? 'text-danger fw-bold' : ''}>
                        {product.stock}
                      </td>
                      <td>{product.price.toFixed(2)} Birr</td>
                      <td>
                        <span className={`badge bg-${product.status === 'In Stock' ? 'success' : product.status === 'Low Stock' ? 'warning' : 'danger'}`}>
                          {product.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-primary me-2"
                          onClick={() => openModal(product)}
                        >
                          <PencilFill />
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => openDelete(product)}
                        >
                          <TrashFill />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center py-4 text-muted">
                      No products found
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{isEditMode ? 'Edit Product' : 'Add New Product'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSave}>
            <div className="row">
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Product Name *</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={newProduct.name}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </div>
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Category *</Form.Label>
                  <Form.Control
                    type="text"
                    name="category"
                    value={newProduct.category}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Stock Quantity</Form.Label>
                  <Form.Control
                    type="number"
                    name="stock"
                    value={newProduct.stock}
                    onChange={handleInputChange}
                    min="0"
                  />
                </Form.Group>
              </div>
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Price (Birr)</Form.Label>
                  <Form.Control
                    type="number"
                    name="price"
                    value={newProduct.price}
                    onChange={handleInputChange}
                    step="0.01"
                    min="0"
                  />
                </Form.Group>
              </div>
            </div>

            {/* Image URL field (optional) */}
            <Form.Group className="mb-3">
              <Form.Label>Product Image URL (optional)</Form.Label>
              <Form.Control
                type="url"
                name="image"
                value={newProduct.image}
                onChange={handleInputChange}
                placeholder="https://example.com/image.jpg"
              />
            </Form.Group>

            <div className="d-grid gap-2 mt-4">
              <Button variant="primary" type="submit" size="lg">
                {isEditMode ? 'Save Changes' : 'Add Product'}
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
          Are you sure you want to delete <strong>{productToDelete?.name}</strong>?
          <p className="text-muted mt-2">This action cannot be undone.</p>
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