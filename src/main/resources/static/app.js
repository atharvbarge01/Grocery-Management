const API_URL = '/api/groceries';

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    loadGroceries();
    
    // Add event listeners
    document.getElementById('groceryForm').addEventListener('submit', handleAddGrocery);
});

// Load all groceries
async function loadGroceries() {
    try {
        const response = await fetch(API_URL);
        const groceries = await response.json();
        
        displayGroceries(groceries);
        updateStats(groceries);
    } catch (error) {
        console.error('Error loading groceries:', error);
        showAlert('Error loading groceries', 'danger');
    }
}

// Display groceries
function displayGroceries(groceries) {
    const groceryList = document.getElementById('groceryList');
    
    if (groceries.length === 0) {
        groceryList.innerHTML = `
            <div class="text-center text-muted py-5">
                <i class="fas fa-shopping-basket fa-3x mb-3"></i>
                <p>No groceries found. Add one above to get started!</p>
            </div>
        `;
        return;
    }
    
    groceryList.innerHTML = groceries.map(grocery => createGroceryHTML(grocery)).join('');
    
    // Add event listeners to buttons
    groceryList.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', handleEditGrocery);
    });
    
    groceryList.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', handleDeleteGrocery);
    });
}

// Create HTML for a grocery item
function createGroceryHTML(grocery) {
    const categoryBadge = grocery.category ? 
        `<span class="badge bg-secondary">${escapeHtml(grocery.category)}</span>` : '';
    
    const quantityDisplay = grocery.quantity + (grocery.unit ? ' ' + grocery.unit : '');
    const priceDisplay = grocery.price ? `₹${grocery.price.toFixed(2)}` : 'Not specified';
    
    return `
        <div class="grocery-item" data-id="${grocery.id}">
            <div class="d-flex justify-content-between align-items-start">
                <div class="flex-grow-1">
                    <div class="grocery-name">
                        <i class="fas fa-shopping-bag text-success"></i> ${escapeHtml(grocery.name)}
                        ${categoryBadge}
                    </div>
                    <div class="grocery-details mt-2">
                        <span class="me-3">
                            <i class="fas fa-weight text-primary"></i> <strong>Quantity:</strong> ${quantityDisplay}
                        </span>
                        <span>
                            <i class="fas fa-rupee-sign text-warning"></i> <strong>Price:</strong> ${priceDisplay}
                        </span>
                    </div>
                    <div class="grocery-date mt-1">
                        <small class="text-muted">
                            <i class="fas fa-calendar"></i> Added: ${formatDate(grocery.createdAt)}
                        </small>
                    </div>
                </div>
            </div>
            <div class="grocery-actions mt-3">
                <button class="btn btn-info btn-sm edit-btn" data-id="${grocery.id}">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-danger btn-sm delete-btn" data-id="${grocery.id}">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `;
}

// Handle add grocery
async function handleAddGrocery(e) {
    e.preventDefault();
    
    const name = document.getElementById('groceryName').value.trim();
    const category = document.getElementById('groceryCategory').value.trim();
    const quantity = parseInt(document.getElementById('groceryQuantity').value);
    const unit = document.getElementById('groceryUnit').value.trim();
    const price = document.getElementById('groceryPrice').value ? 
        parseFloat(document.getElementById('groceryPrice').value) : null;
    
    if (!name || !quantity || quantity < 1) {
        showAlert('Please enter valid name and quantity', 'warning');
        return;
    }
    
    const grocery = {
        name,
        category: category || null,
        quantity,
        unit: unit || null,
        price: price || null
    };
    
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(grocery)
        });
        
        if (response.ok) {
            document.getElementById('groceryForm').reset();
            showAlert('Grocery item added successfully!', 'success');
            loadGroceries();
        } else {
            showAlert('Error adding grocery item', 'danger');
        }
    } catch (error) {
        console.error('Error adding grocery:', error);
        showAlert('Error adding grocery item', 'danger');
    }
}

// Handle edit grocery
async function handleEditGrocery(e) {
    const groceryId = parseInt(e.target.closest('.edit-btn').dataset.id);
    
    try {
        const response = await fetch(`${API_URL}/${groceryId}`);
        const grocery = await response.json();
        
        // Pre-fill form with existing values
        document.getElementById('groceryName').value = grocery.name;
        document.getElementById('groceryCategory').value = grocery.category || '';
        document.getElementById('groceryQuantity').value = grocery.quantity;
        document.getElementById('groceryUnit').value = grocery.unit || '';
        document.getElementById('groceryPrice').value = grocery.price || '';
        
        // Scroll to form
        document.getElementById('groceryForm').scrollIntoView({ behavior: 'smooth' });
        
        // Change form submit behavior to update instead of create
        const form = document.getElementById('groceryForm');
        const originalHandler = form.onsubmit;
        form.onsubmit = async function(e) {
            e.preventDefault();
            
            const updatedGrocery = {
                name: document.getElementById('groceryName').value.trim(),
                category: document.getElementById('groceryCategory').value.trim() || null,
                quantity: parseInt(document.getElementById('groceryQuantity').value),
                unit: document.getElementById('groceryUnit').value.trim() || null,
                price: document.getElementById('groceryPrice').value ? 
                    parseFloat(document.getElementById('groceryPrice').value) : null
            };
            
            try {
                const updateResponse = await fetch(`${API_URL}/${groceryId}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(updatedGrocery)
                });
                
                if (updateResponse.ok) {
                    form.reset();
                    form.onsubmit = originalHandler;
                    showAlert('Grocery item updated successfully!', 'success');
                    loadGroceries();
                } else {
                    showAlert('Error updating grocery item', 'danger');
                }
            } catch (error) {
                console.error('Error updating grocery:', error);
                showAlert('Error updating grocery item', 'danger');
            }
        };
        
        showAlert('Form filled with grocery details. Update and submit.', 'info');
    } catch (error) {
        console.error('Error editing grocery:', error);
        showAlert('Error editing grocery item', 'danger');
    }
}

// Handle delete grocery
async function handleDeleteGrocery(e) {
    const groceryId = parseInt(e.target.closest('.delete-btn').dataset.id);
    
    if (!confirm('Are you sure you want to delete this grocery item?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/${groceryId}`, {
            method: 'DELETE'
        });
        
        if (response.ok || response.status === 204) {
            showAlert('Grocery item deleted successfully!', 'success');
            loadGroceries();
        } else {
            showAlert('Error deleting grocery item', 'danger');
        }
    } catch (error) {
        console.error('Error deleting grocery:', error);
        showAlert('Error deleting grocery item', 'danger');
    }
}

// Update statistics
function updateStats(groceries) {
    const total = groceries.length;
    const totalQuantity = groceries.reduce((sum, item) => sum + (item.quantity || 0), 0);
    const totalValue = groceries.reduce((sum, item) => {
        const itemValue = (item.price || 0) * (item.quantity || 0);
        return sum + itemValue;
    }, 0);
    
    document.getElementById('totalGroceries').textContent = total;
    document.getElementById('totalQuantity').textContent = totalQuantity;
    document.getElementById('totalValue').textContent = `₹${totalValue.toFixed(2)}`;
}

// Show alert
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const container = document.querySelector('.container');
    container.insertBefore(alertDiv, container.firstChild);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Escape HTML
function escapeHtml(text) {
    if (!text) return '';
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}
