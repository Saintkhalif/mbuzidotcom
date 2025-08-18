document.addEventListener('DOMContentLoaded', function() {
    const orderForm = document.getElementById('orderForm');
    const confirmCheckbox = document.getElementById('confirmOrder');
    
    if (!orderForm) return;

    // Price mapping for each item
    const itemPrices = {
        // Goat Meat
        "Kichwa (Head)": 800,
        "Matumbo (Tripe)": 350,
        "Miguu (Legs)": 450,
        "Ngozi (Skin)": 300,
        "Goat Ribs": 500,
        "Choma (Roast)": 550,
        "Whole Goat": 8000,
        "Special Mix": 400,
        // Honey
        "Raw Honey (500ml)": 800,
        "Raw Honey (1L)": 1500,
        "Comb Honey": 1200,
        "Ginger Infused Honey": 1000,
        "Lemon Infused Honey": 1000,
        "Garlic Infused Honey": 1200,
        "Honey Gift Pack": 3500,
        "Bulk Honey (5L)": 6500,
        // Groceries & Services
        "Fresh Vegetables": 50,
        "Fresh Fruits": 80,
        "Herbs & Spices": 100,
        "Dairy Products": 120,
        "Chopped Vegetables": 100,
        "Guacamole Prep": 200,
        "Fruit Salad": 150,
        "Marinated Meat": 250
    };

    // Prefill from URL parameters if available
    const urlParams = new URLSearchParams(window.location.search);
    const productFromUrl = urlParams.get('product');
    
    if (productFromUrl) {
        const itemSelect = document.getElementById('item');
        for (let i = 0; i < itemSelect.options.length; i++) {
            if (itemSelect.options[i].text.includes(productFromUrl)) {
                itemSelect.selectedIndex = i;
                break;
            }
        }
    }

    // Function to get clean item name (without price)
    function getCleanItemName(itemString) {
        if (!itemString) return '';
        return itemString.split(' - ')[0].trim();
    }

    // Update order summary function
    function updateOrderSummary() {
        const formData = new FormData(orderForm);
        const order = Object.fromEntries(formData.entries());
        const cleanItemName = getCleanItemName(order.item);
        
        // Update display fields
        document.getElementById('summaryItem').textContent = cleanItemName || '-';
        document.getElementById('summaryQuantity').textContent = 
            `${order.quantity || '1'} ${order.unit || 'kg'}`;
        document.getElementById('summaryDelivery').textContent = order.delivery || '-';
        document.getElementById('summaryPayment').textContent = order.payment || '-';
        
        // Calculate total
        let total = 0;
        const price = itemPrices[cleanItemName] || 0;
        const quantity = parseFloat(order.quantity) || 1;
        
        if (price > 0) {
            total = price * quantity;
            
            // Add delivery fee if applicable
            if (order.delivery === 'Home Delivery') {
                total += 50;
            }
            
            // Format with commas for Kenyan currency
            document.getElementById('summaryTotal').textContent = `KES ${total.toLocaleString('en-KE')}`;
        } else {
            document.getElementById('summaryTotal').textContent = 'Select an item';
        }
    }

    // Set up event listeners
    ['item', 'quantity', 'unit', 'payment'].forEach(id => {
        const element = document.getElementById(id);
        if (element) element.addEventListener('change', updateOrderSummary);
    });
    
    document.querySelectorAll('input[name="delivery"]').forEach(radio => {
        radio.addEventListener('change', updateOrderSummary);
    });

    // Auto-update summary when typing quantity
    const quantityInput = document.getElementById('quantity');
    if (quantityInput) quantityInput.addEventListener('input', updateOrderSummary);

    // Initial update
    updateOrderSummary();

    // Form submission handler
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (confirmCheckbox && !confirmCheckbox.checked) {
            alert('Please confirm your order details are correct by checking the box');
            return;
        }

        const formData = new FormData(orderForm);
        const order = Object.fromEntries(formData.entries());
        const cleanItemName = getCleanItemName(order.item);
        
        const price = itemPrices[cleanItemName] || 0;
        const quantity = parseFloat(order.quantity) || 1;
        let total = price * quantity;
        
        if (order.delivery === 'Home Delivery') {
            total += 50;
        }

        // Build WhatsApp message
        const messageLines = [
            '🌟 *NEW ORDER* 🌟',
            'Hi! Id like to place an order',
            '',
            `*Item:* ${cleanItemName || 'Not specified'}`,
            `*Quantity:* ${order.quantity || '1'} ${order.unit || 'kg'}`,
            `*Unit Price:* KES ${price.toLocaleString('en-KE')}`,
            `*Delivery Method:* ${order.delivery || 'Not specified'}`,
            `*Name:* ${order.name || 'Not specified'}`,
            `*Phone:* ${order.phone || 'Not provided'}`,
            `*Address:* ${order.address || 'Not provided'}`,
            `*Payment Method:* ${order.payment || 'Not specified'}`,
            ...(order.notes ? [`*Special Instructions:* ${order.notes}`] : []),
            '',
            `*SUBTOTAL:* KES ${(price * quantity).toLocaleString('en-KE')}`,
            ...(order.delivery === 'Home Delivery' ? [`*Delivery Fee:* KES 50`] : []),
            `*TOTAL AMOUNT:* KES ${total.toLocaleString('en-KE')}`,
            '',
            'Please confirm receipt of this order.',
            'Thank you! 🐐🍯'
        ];

        const encodedMessage = messageLines.map(line => 
            encodeURIComponent(line)
        ).join('%0A');
        
        const whatsappUrl = `https://wa.me/254718636362?text=${encodedMessage}`;

        try {
            // Open WhatsApp in a new tab
            const newWindow = window.open(whatsappUrl, '_blank');
            
            // After a short delay, reload the page
            setTimeout(() => {
                window.location.reload();
            }, 500);
            
        } catch (e) {
            console.error('Error:', e);
            window.location.href = whatsappUrl;
            setTimeout(() => {
                window.location.reload();
            }, 2000);
        }
    });
});