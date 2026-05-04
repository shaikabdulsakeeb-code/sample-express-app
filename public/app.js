document.addEventListener('DOMContentLoaded', () => {
    const itemList = document.getElementById('itemList');
    const itemForm = document.getElementById('itemForm');
    const modalOverlay = document.getElementById('modalOverlay');
    const openAddModal = document.getElementById('openAddModal');
    const closeModal = document.getElementById('closeModal');
    const modalTitle = document.getElementById('modalTitle');
    
    let isEditing = false;

    const fetchItems = async () => {
        try {
            const res = await fetch('/api/items');
            const items = await res.json();
            renderItems(items);
        } catch (err) {
            itemList.innerHTML = 'Error loading items.';
        }
    };

    const renderItems = (items) => {
        if (items.length === 0) {
            itemList.innerHTML = 'No items found.';
            return;
        }

        let html = '<ul>';
        items.forEach(item => {
            html += `
                <li>
                    <strong>${item.name}</strong> - ${item.description}
                    <button onclick="editItem(${item.id})">Edit</button>
                    <button onclick="deleteItem(${item.id})">Delete</button>
                </li>
            `;
        });
        html += '</ul>';
        itemList.innerHTML = html;
    };

    openAddModal.addEventListener('click', () => {
        isEditing = false;
        modalTitle.innerText = 'Add New Item';
        itemForm.reset();
        document.getElementById('itemId').value = '';
        modalOverlay.style.display = 'block';
    });

    closeModal.addEventListener('click', () => {
        modalOverlay.style.display = 'none';
    });

    itemForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('itemId').value;
        const name = document.getElementById('name').value;
        const description = document.getElementById('description').value;
        
        const method = isEditing ? 'PUT' : 'POST';
        const url = isEditing ? `/api/items/${id}` : '/api/items';

        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, description })
        });

        if (res.ok) {
            modalOverlay.style.display = 'none';
            fetchItems();
        }
    });

    window.editItem = async (id) => {
        isEditing = true;
        modalTitle.innerText = 'Edit Item';
        const res = await fetch(`/api/items/${id}`);
        const item = await res.json();
        document.getElementById('itemId').value = item.id;
        document.getElementById('name').value = item.name;
        document.getElementById('description').value = item.description;
        modalOverlay.style.display = 'block';
    };

    window.deleteItem = async (id) => {
        if (!confirm('Delete?')) return;
        const res = await fetch(`/api/items/${id}`, { method: 'DELETE' });
        if (res.ok) fetchItems();
    };

    fetchItems();
});
