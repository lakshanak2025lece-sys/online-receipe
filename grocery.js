let manualItems = [];
let boughtItems = []; // Array of strings (unique keys for checked items)

function initGrocery() {
  const storedManual = localStorage.getItem('nourish_manual_grocery');
  if (storedManual) {
    manualItems = JSON.parse(storedManual);
  } else {
    manualItems = [];
  }

  const storedBought = localStorage.getItem('nourish_bought_items');
  if (storedBought) {
    boughtItems = JSON.parse(storedBought);
  } else {
    boughtItems = [];
  }
}

function getManualItems() {
  return manualItems;
}

function saveManualItems() {
  localStorage.setItem('nourish_manual_grocery', JSON.stringify(manualItems));
}

function saveBoughtItems() {
  localStorage.setItem('nourish_bought_items', JSON.stringify(boughtItems));
}

// Add manual grocery item
function addManualItem(name, amount, unit, category) {
  const newItem = {
    id: 'man_' + Date.now(),
    name: name.trim(),
    amount: parseFloat(amount),
    unit: unit.trim().toLowerCase(),
    category: category || 'Other',
    isManual: true
  };
  manualItems.push(newItem);
  saveManualItems();
  return newItem;
}

// Delete manual grocery item
function deleteManualItem(id) {
  manualItems = manualItems.filter(item => item.id !== id);
  saveManualItems();
  
  // Also clean up boughtItems if it was checked
  boughtItems = boughtItems.filter(key => !key.startsWith(`manual:${id}`));
  saveBoughtItems();
}

// Toggle checkbox for grocery item
function toggleBoughtState(itemKey, isChecked) {
  if (isChecked) {
    if (!boughtItems.includes(itemKey)) {
      boughtItems.push(itemKey);
    }
  } else {
    boughtItems = boughtItems.filter(k => k !== itemKey);
  }
  saveBoughtItems();
}

// Clear all checked items
function clearCheckedItems() {
  // 1. Delete manual items that are checked
  const manualIdsToDelete = boughtItems
    .filter(key => key.startsWith('manual:'))
    .map(key => key.split(':')[1]);
  
  manualItems = manualItems.filter(item => !manualIdsToDelete.includes(item.id));
  saveManualItems();
  
  // 2. Clear all entries in boughtItems
  boughtItems = [];
  saveBoughtItems();
}

// Compile and aggregate ingredients
function compileGroceryList() {
  const mealPlan = getMealPlan();
  const aggregated = {}; // Format: { Category: { ItemName_Unit: { name, amount, unit, category, keys: [] } } }

  // 1. Traverse meal planner and add ingredients
  Object.keys(mealPlan).forEach(day => {
    Object.keys(mealPlan[day]).forEach(slot => {
      const recipeId = mealPlan[day][slot];
      if (recipeId) {
        const recipe = getRecipeById(recipeId);
        if (recipe && recipe.ingredients) {
          recipe.ingredients.forEach(ing => {
            const cat = ing.category || 'Other';
            const name = ing.name.trim();
            const unit = ing.unit.trim().toLowerCase();
            const amount = parseFloat(ing.amount) || 0;

            if (!aggregated[cat]) {
              aggregated[cat] = {};
            }

            const itemKey = `${name.toLowerCase()}_${unit}`;
            if (aggregated[cat][itemKey]) {
              aggregated[cat][itemKey].amount += amount;
            } else {
              aggregated[cat][itemKey] = {
                name: name,
                amount: amount,
                unit: ing.unit, // Keep original casing for rendering
                category: cat,
                isManual: false
              };
            }
          });
        }
      }
    });
  });

  // 2. Add manual items
  manualItems.forEach(item => {
    const cat = item.category || 'Other';
    const name = item.name.trim();
    const unit = item.unit.trim().toLowerCase();
    const amount = parseFloat(item.amount) || 0;

    if (!aggregated[cat]) {
      aggregated[cat] = {};
    }

    const itemKey = `manual_${item.id}_${unit}`; // Make manual keys unique to avoid aggregation with meal ingredients
    aggregated[cat][itemKey] = {
      id: item.id,
      name: name,
      amount: amount,
      unit: item.unit,
      category: cat,
      isManual: true
    };
  });

  return aggregated;
}

// Render grocery checklist
function renderGrocery(container, totalLabel, boughtLabel, progressFill, onToggleCallback, onDeleteManualCallback) {
  container.innerHTML = '';
  const listData = compileGroceryList();
  
  let totalCount = 0;
  let boughtCount = 0;
  
  const categories = Object.keys(listData).sort();

  if (categories.length === 0) {
    container.innerHTML = `<div class="empty-results-text">Your grocery list is empty. Add meals to your Planner or enter custom items!</div>`;
    totalLabel.textContent = '0';
    boughtLabel.textContent = '0';
    progressFill.style.width = '0%';
    return;
  }

  categories.forEach(cat => {
    const items = listData[cat];
    const itemKeys = Object.keys(items);
    if (itemKeys.length === 0) return;

    const section = document.createElement('div');
    section.className = 'grocery-category-section';
    section.innerHTML = `
      <h3>${cat}</h3>
      <div class="grocery-items-list"></div>
    `;

    const itemsContainer = section.querySelector('.grocery-items-list');

    itemKeys.forEach(key => {
      const item = items[key];
      totalCount++;
      
      // Determine unique state-tracking key
      const stateKey = item.isManual 
        ? `manual:${item.id}` 
        : `plan:${cat.toLowerCase()}:${item.name.toLowerCase()}:${item.unit.toLowerCase()}`;
        
      const isChecked = boughtItems.includes(stateKey);
      if (isChecked) {
        boughtCount++;
      }

      const itemRow = document.createElement('div');
      itemRow.className = 'grocery-item';
      
      // Simple display format
      const displayAmount = Math.round(item.amount * 100) / 100;
      
      itemRow.innerHTML = `
        <div class="grocery-item-left">
          <label class="checkbox-container">
            <input type="checkbox" data-key="${stateKey}" ${isChecked ? 'checked' : ''}>
            <span class="checkmark"></span>
            <span class="item-text">${item.name}</span>
          </label>
        </div>
        <div class="grocery-item-right">
          <span class="grocery-item-qty">${displayAmount} ${item.unit}</span>
          ${item.isManual ? `
            <button class="btn-delete-grocery-item" title="Delete Item" data-id="${item.id}">
              <i data-lucide="trash-2"></i>
            </button>
          ` : ''}
        </div>
      `;

      // Checkbox event
      itemRow.querySelector('input[type="checkbox"]').addEventListener('change', (e) => {
        toggleBoughtState(stateKey, e.target.checked);
        onToggleCallback();
      });

      // Delete manual item event
      if (item.isManual) {
        itemRow.querySelector('.btn-delete-grocery-item').addEventListener('click', () => {
          onDeleteManualCallback(item.id);
        });
      }

      itemsContainer.appendChild(itemRow);
    });

    container.appendChild(section);
  });

  // Update summaries
  totalLabel.textContent = totalCount;
  boughtLabel.textContent = boughtCount;
  const pct = totalCount > 0 ? Math.round((boughtCount / totalCount) * 100) : 0;
  progressFill.style.width = `${pct}%`;

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Export list as text for copy
function exportGroceryListAsText() {
  const listData = compileGroceryList();
  const categories = Object.keys(listData).sort();
  
  if (categories.length === 0) {
    return "Your NourishPlan Shopping List is empty!";
  }

  let text = "🛒 NOURISHPLAN GROCERY SHOPPING LIST 🛒\n";
  text += "Generated on: " + new Date().toLocaleDateString() + "\n\n";

  categories.forEach(cat => {
    text += `📂 ${cat.toUpperCase()}\n`;
    const items = listData[cat];
    Object.keys(items).forEach(key => {
      const item = items[key];
      const displayAmount = Math.round(item.amount * 100) / 100;
      text += ` [ ] ${item.name} (${displayAmount} ${item.unit})\n`;
    });
    text += "\n";
  });

  return text;
}
