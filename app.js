// DOM Elements
const elements = {
  // Navigation Tabs
  navItems: document.querySelectorAll('.nav-item, .mobile-nav-item'),
  tabPanels: document.querySelectorAll('.tab-panel'),
  tabTitle: document.getElementById('tab-title'),
  greetingText: document.getElementById('header-greeting'),
  headerDate: document.getElementById('header-date'),
  
  // Theme Toggle Buttons
  themeToggleSidebar: document.getElementById('theme-toggle-sidebar'),
  themeToggleHeader: document.getElementById('theme-toggle-header'),
  
  // Dashboard elements
  todayMealsContainer: document.getElementById('today-meals-container'),
  calCount: document.getElementById('dashboard-cal-count'),
  proteinProgress: document.getElementById('dashboard-protein-progress'),
  carbsProgress: document.getElementById('dashboard-carbs-progress'),
  fatProgress: document.getElementById('dashboard-fat-progress'),
  calRing: document.getElementById('calorie-progress-ring'),
  calPercentText: document.getElementById('cal-percent'),
  calBarFill: document.getElementById('cal-bar-fill'),
  waterFillLevel: document.getElementById('water-fill-level'),
  waterValText: document.getElementById('water-value-display'),
  waterGoalText: document.getElementById('water-goal-display'),
  
  // Dashboard Action buttons
  dashboardGoPlanner: document.getElementById('dashboard-go-to-planner'),
  dashboardConfigTargets: document.getElementById('dashboard-configure-targets-1'),
  btnAddWater250: document.getElementById('btn-add-water-250'),
  btnAddWater500: document.getElementById('btn-add-water-500'),
  btnResetWater: document.getElementById('btn-reset-water'),
  
  actionAddRecipe: document.getElementById('action-add-recipe'),
  actionViewGrocery: document.getElementById('action-view-grocery'),
  actionPlanMeal: document.getElementById('action-plan-meal'),
  actionClearPlan: document.getElementById('action-clear-plan'),

  // Recipe catalog tab elements
  recipeSearch: document.getElementById('recipe-search'),
  recipeFilterCategory: document.getElementById('recipe-filter-category'),
  recipeFilterDifficulty: document.getElementById('recipe-filter-difficulty'),
  recipesContainer: document.getElementById('recipes-container'),
  btnNewRecipe: document.getElementById('btn-new-recipe'),

  // Planner tab elements
  plannerCalendarContainer: document.getElementById('planner-calendar-container'),
  btnResetPlannerWeek: document.getElementById('btn-clear-planner-week'),

  // Grocery tab elements
  groceryItemsContainer: document.getElementById('grocery-items-container'),
  addManualGroceryForm: document.getElementById('add-manual-grocery-form'),
  groceryTotalCount: document.getElementById('grocery-total-count'),
  groceryBoughtCount: document.getElementById('grocery-bought-count'),
  groceryProgressFill: document.getElementById('grocery-progress-fill'),
  btnExportGrocery: document.getElementById('btn-export-grocery'),
  btnClearBought: document.getElementById('btn-clear-bought'),
  
  // Nutrition tab elements
  calBoxCurrent: document.getElementById('nut-cal-current'),
  calBoxTarget: document.getElementById('nut-cal-target'),
  calBoxFill: document.getElementById('nut-cal-fill'),
  calBoxStatus: document.getElementById('nut-cal-status'),

  proteinBoxCurrent: document.getElementById('nut-protein-current'),
  proteinBoxTarget: document.getElementById('nut-protein-target'),
  proteinBoxFill: document.getElementById('nut-protein-fill'),
  proteinBoxStatus: document.getElementById('nut-protein-status'),

  carbsBoxCurrent: document.getElementById('nut-carbs-current'),
  carbsBoxTarget: document.getElementById('nut-carbs-target'),
  carbsBoxFill: document.getElementById('nut-carbs-fill'),
  carbsBoxStatus: document.getElementById('nut-carbs-status'),

  fatBoxCurrent: document.getElementById('nut-fat-current'),
  fatBoxTarget: document.getElementById('nut-fat-target'),
  fatBoxFill: document.getElementById('nut-fat-fill'),
  fatBoxStatus: document.getElementById('nut-fat-status'),

  weeklyChart: document.getElementById('nutrition-weekly-chart'),
  targetsSettingsForm: document.getElementById('targets-settings-form'),
  
  formCal: document.getElementById('target-calories'),
  formProtein: document.getElementById('target-protein'),
  formCarbs: document.getElementById('target-carbs'),
  formFat: document.getElementById('target-fat'),
  formWater: document.getElementById('target-water'),

  // Modals
  recipeDetailModal: document.getElementById('recipe-detail-modal'),
  recipeDetailBody: document.getElementById('recipe-detail-body'),
  recipeEditorModal: document.getElementById('recipe-editor-modal'),
  recipeEditorForm: document.getElementById('recipe-editor-form'),
  recipeEditorTitle: document.getElementById('recipe-editor-title'),
  editRecipeId: document.getElementById('edit-recipe-id'),
  btnFormAddIngredient: document.getElementById('btn-add-form-ingredient'),
  btnFormAddInstruction: document.getElementById('btn-add-form-instruction'),
  formIngredientsContainer: document.getElementById('form-ingredients-container'),
  formInstructionsContainer: document.getElementById('form-instructions-container'),
  btnCancelRecipeForm: document.getElementById('btn-close-recipe-editor'),
  
  mealSelectorModal: document.getElementById('meal-selector-modal'),
  mealSelectorTitle: document.getElementById('meal-selector-title'),
  mealSelectorSubtitle: document.getElementById('meal-selector-subtitle'),
  mealSelectorSearch: document.getElementById('meal-selector-search'),
  mealSelectorContainer: document.getElementById('meal-selector-container')
};

// Global Temp state for planning assignments
let activeSelectionDay = null;
let activeSelectionSlot = null;

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Initialize state from modules
  initRecipes();
  initMealPlan();
  initGrocery();
  initNutrition();

  // Load Date in Header
  loadHeaderDate();

  // Navigation tab click handlers
  setupNavigation();

  // Theme mode toggle setup
  setupThemeToggle();

  // Setup dashboard event listeners
  setupDashboardListeners();

  // Setup recipe catalog filter event listeners
  setupRecipeTabListeners();

  // Setup weekly planner event listeners
  setupPlannerTabListeners();

  // Setup grocery list event listeners
  setupGroceryTabListeners();

  // Setup nutrition targets form
  setupNutritionTabListeners();

  // Setup modal backdrop & close click handlers
  setupModalDismissals();

  // Initial UI Render
  renderActiveTab('dashboard');
});

function loadHeaderDate() {
  const options = { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' };
  const today = new Date();
  elements.headerDate.textContent = today.toLocaleDateString('en-US', options);
}

/* ==========================================================================
   THEME TOGGLE SETUP
   ========================================================================== */
function setupThemeToggle() {
  // Load saved theme
  const savedTheme = localStorage.getItem('nourish_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const toggleAction = () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('nourish_theme', newTheme);
  };

  elements.themeToggleSidebar.addEventListener('click', toggleAction);
  elements.themeToggleHeader.addEventListener('click', toggleAction);
}

/* ==========================================================================
   ROUTING & NAVIGATION
   ========================================================================== */
function setupNavigation() {
  elements.navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetTab = item.dataset.tab;
      renderActiveTab(targetTab);
    });
  });
}

function renderActiveTab(tabName) {
  // 1. Update Navigation Buttons
  elements.navItems.forEach(btn => {
    if (btn.dataset.tab === tabName) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // 2. Toggle Tab Panels
  elements.tabPanels.forEach(panel => {
    if (panel.id === `${tabName}-tab`) {
      panel.classList.add('active');
    } else {
      panel.classList.remove('active');
    }
  });

  // 3. Set Header Title
  const titles = {
    dashboard: 'Dashboard',
    recipes: 'Recipe Book',
    planner: 'Meal Planner',
    grocery: 'Smart Grocery List',
    nutrition: 'Nutrition & Targets'
  };
  elements.tabTitle.textContent = titles[tabName] || 'NourishPlan';

  // 4. Set Header Greeting
  const todayStr = getTodayDayName();
  if (tabName === 'dashboard') {
    elements.greetingText.textContent = `Welcome back! Today is ${todayStr}.`;
  } else if (tabName === 'recipes') {
    elements.greetingText.textContent = 'Explore, create, and search your collection of recipes.';
  } else if (tabName === 'planner') {
    elements.greetingText.textContent = 'Schedule meals for the week and manage your caloric balance.';
  } else if (tabName === 'grocery') {
    elements.greetingText.textContent = 'Aggregated ingredients list automatically compiled from your meal plan.';
  } else if (tabName === 'nutrition') {
    elements.greetingText.textContent = 'Track macro-nutrients totals and customize your nutrition goals.';
  }

  // 5. Render specific tabs on activate
  if (tabName === 'dashboard') {
    renderDashboardTab();
  } else if (tabName === 'recipes') {
    triggerRecipeRender();
  } else if (tabName === 'planner') {
    triggerPlannerRender();
  } else if (tabName === 'grocery') {
    triggerGroceryRender();
  } else if (tabName === 'nutrition') {
    triggerNutritionRender();
  }

  // Auto-scroll main window to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ==========================================================================
   DASHBOARD VIEW
   ========================================================================== */
function setupDashboardListeners() {
  elements.dashboardGoPlanner.addEventListener('click', () => renderActiveTab('planner'));
  elements.dashboardConfigTargets.addEventListener('click', () => renderActiveTab('nutrition'));

  // Hydration Actions
  elements.btnAddWater250.addEventListener('click', () => {
    addWater(250);
    updateDashboardNutrition();
  });

  elements.btnAddWater500.addEventListener('click', () => {
    addWater(500);
    updateDashboardNutrition();
  });

  elements.btnResetWater.addEventListener('click', () => {
    resetWater();
    updateDashboardNutrition();
  });

  // Quick Action triggers
  elements.actionAddRecipe.addEventListener('click', () => openRecipeEditorModal());
  elements.actionViewGrocery.addEventListener('click', () => renderActiveTab('grocery'));
  elements.actionPlanMeal.addEventListener('click', () => renderActiveTab('planner'));
  elements.actionClearPlan.addEventListener('click', () => {
    if (confirm('Clear the entire scheduled meal plan for this week?')) {
      clearMealPlan();
      updateDashboardNutrition();
      renderDashboardTab();
    }
  });
}

function updateDashboardNutrition() {
  updateDashboardMetrics({
    calCount: elements.calCount,
    proteinProgress: elements.proteinProgress,
    carbsProgress: elements.carbsProgress,
    fatProgress: elements.fatProgress,
    calRing: elements.calRing,
    calPercentText: elements.calPercentText,
    calBarFill: elements.calBarFill,
    waterFillLevel: elements.waterFillLevel,
    waterValText: elements.waterValText,
    waterGoalText: elements.waterGoalText
  });
}

function renderDashboardTab() {
  // 1. Run stats metric updates
  updateDashboardNutrition();

  // 2. Render Today's Menu Row Items
  elements.todayMealsContainer.innerHTML = '';
  const today = getTodayDayName();
  const mealPlan = getMealPlan();
  const todayPlan = mealPlan[today] || { Breakfast: null, Lunch: null, Dinner: null, Snacks: null };
  const slots = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

  let scheduledCount = 0;

  slots.forEach(slot => {
    const recipeId = todayPlan[slot];
    const recipe = recipeId ? getRecipeById(recipeId) : null;
    const row = document.createElement('div');
    row.className = 'today-meal-row';

    if (recipe) {
      scheduledCount++;
      const imgUrl = recipe.image || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80';
      row.innerHTML = `
        <div class="today-meal-time">${slot}</div>
        <img class="today-meal-photo" src="${imgUrl}" alt="${recipe.name}">
        <div class="today-meal-info">
          <div class="today-meal-name">${recipe.name}</div>
          <div class="text-secondary text-xs">Cooking time: ${recipe.prepTime + recipe.cookTime} mins • ${recipe.calories} kcal</div>
        </div>
        <button class="btn btn-secondary btn-sm btn-dash-view" data-id="${recipe.id}">View Details</button>
      `;
      row.querySelector('.btn-dash-view').addEventListener('click', () => {
        openRecipeDetailModal(recipe.id);
      });
    } else {
      row.className = 'today-meal-row empty-row';
      row.innerHTML = `
        <div class="today-meal-time">${slot}</div>
        <div class="today-meal-info">
          <div class="today-meal-name">No meal planned</div>
        </div>
        <button class="btn btn-secondary btn-sm btn-dash-add" data-slot="${slot}">+ Add</button>
      `;
      row.querySelector('.btn-dash-add').addEventListener('click', () => {
        activeSelectionDay = today;
        activeSelectionSlot = slot;
        openMealSelectorModal();
      });
    }

    elements.todayMealsContainer.appendChild(row);
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

/* ==========================================================================
   RECIPE BOOK VIEW & MODAL FORMS
   ========================================================================== */
function setupRecipeTabListeners() {
  elements.recipeSearch.addEventListener('input', triggerRecipeRender);
  elements.recipeFilterCategory.addEventListener('change', triggerRecipeRender);
  elements.recipeFilterDifficulty.addEventListener('change', triggerRecipeRender);
  elements.btnNewRecipe.addEventListener('click', () => openRecipeEditorModal());

  // Form row additions
  elements.btnFormAddIngredient.addEventListener('click', () => addFormIngredientRow());
  elements.btnFormAddInstruction.addEventListener('click', () => addFormInstructionRow());

  // Form Submit
  elements.recipeEditorForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleRecipeFormSubmit();
  });

  elements.btnCancelRecipeForm.addEventListener('click', () => {
    closeModal(elements.recipeEditorModal);
  });
}

function triggerRecipeRender() {
  renderRecipes(
    elements.recipesContainer,
    elements.recipeSearch.value,
    elements.recipeFilterCategory.value,
    elements.recipeFilterDifficulty.value,
    openRecipeDetailModal
  );
}

// Populate ingredient row into Recipe Editor
function addFormIngredientRow(name = '', amount = '', unit = '', category = 'Produce') {
  const row = document.createElement('div');
  row.className = 'form-ingredient-row';
  
  // Build category options
  const catOptions = INGREDIENT_CATEGORIES.map(cat => 
    `<option value="${cat}" ${cat === category ? 'selected' : ''}>${cat}</option>`
  ).join('');

  row.innerHTML = `
    <input type="number" step="any" placeholder="Qty" class="ing-qty-input" value="${amount}" required style="width: 70px;">
    <input type="text" placeholder="Unit" class="ing-unit-input" value="${unit}" style="width: 80px;">
    <input type="text" placeholder="Ingredient Name" class="ing-name-input" value="${name}" required style="flex-grow: 1;">
    <select class="ing-cat-input select-input" style="width: 120px;">
      ${catOptions}
    </select>
    <button type="button" class="btn-remove-form-row" title="Remove row">
      <i data-lucide="trash-2" class="icon-xs"></i>
    </button>
  `;

  row.querySelector('.btn-remove-form-row').addEventListener('click', () => {
    row.remove();
  });

  elements.formIngredientsContainer.appendChild(row);
  
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Populate instruction row step
function addFormInstructionRow(content = '') {
  const row = document.createElement('div');
  row.className = 'form-instruction-row';
  
  row.innerHTML = `
    <span class="step-num text-secondary text-sm font-semibold" style="min-width: 20px;"></span>
    <input type="text" placeholder="Step description..." class="inst-content-input" value="${content}" required style="flex-grow: 1;">
    <button type="button" class="btn-remove-form-row" title="Remove step">
      <i data-lucide="trash-2" class="icon-xs"></i>
    </button>
  `;

  row.querySelector('.btn-remove-form-row').addEventListener('click', () => {
    row.remove();
    renumberInstructionSteps();
  });

  elements.formInstructionsContainer.appendChild(row);
  renumberInstructionSteps();

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function renumberInstructionSteps() {
  const steps = elements.formInstructionsContainer.querySelectorAll('.step-num');
  steps.forEach((step, idx) => {
    step.textContent = `${idx + 1}.`;
  });
}

function openRecipeEditorModal(recipeId = null) {
  // Clear form first
  elements.recipeEditorForm.reset();
  elements.editRecipeId.value = '';
  elements.formIngredientsContainer.innerHTML = '';
  elements.formInstructionsContainer.innerHTML = '';

  if (recipeId) {
    // Edit existing recipe
    elements.recipeEditorTitle.textContent = 'Edit Recipe';
    const recipe = getRecipeById(recipeId);
    if (!recipe) return;

    elements.editRecipeId.value = recipe.id;
    document.getElementById('recipe-form-name').value = recipe.name;
    document.getElementById('recipe-form-category').value = recipe.category;
    document.getElementById('recipe-form-prep').value = recipe.prepTime;
    document.getElementById('recipe-form-cook').value = recipe.cookTime;
    document.getElementById('recipe-form-servings').value = recipe.servings;
    document.getElementById('recipe-form-difficulty').value = recipe.difficulty;
    document.getElementById('recipe-form-image').value = recipe.image || '';
    
    document.getElementById('recipe-form-cal').value = recipe.calories;
    document.getElementById('recipe-form-protein').value = recipe.protein;
    document.getElementById('recipe-form-carbs').value = recipe.carbs;
    document.getElementById('recipe-form-fat').value = recipe.fat;
    document.getElementById('recipe-form-tags').value = recipe.tags.join(', ');

    // Fill ingredients
    recipe.ingredients.forEach(ing => {
      addFormIngredientRow(ing.name, ing.amount, ing.unit, ing.category);
    });

    // Fill instructions
    recipe.instructions.forEach(inst => {
      addFormInstructionRow(inst);
    });
  } else {
    // New recipe
    elements.recipeEditorTitle.textContent = 'Create New Recipe';
    // Add one starting row for ease of use
    addFormIngredientRow();
    addFormInstructionRow();
  }

  openModal(elements.recipeEditorModal);
}

function handleRecipeFormSubmit() {
  const recipeId = elements.editRecipeId.value;
  
  // Extract ingredients
  const ingredientRows = elements.formIngredientsContainer.querySelectorAll('.form-ingredient-row');
  const ingredients = Array.from(ingredientRows).map(row => {
    return {
      name: row.querySelector('.ing-name-input').value.trim(),
      amount: parseFloat(row.querySelector('.ing-qty-input').value),
      unit: row.querySelector('.ing-unit-input').value.trim(),
      category: row.querySelector('.ing-cat-input').value
    };
  });

  // Extract instructions
  const instructionRows = elements.formInstructionsContainer.querySelectorAll('.form-instruction-row');
  const instructions = Array.from(instructionRows).map(row => 
    row.querySelector('.inst-content-input').value.trim()
  );

  // Split tags
  const rawTags = document.getElementById('recipe-form-tags').value;
  const tags = rawTags ? rawTags.split(',').map(t => t.trim()).filter(t => t !== '') : [];

  const recipeData = {
    name: document.getElementById('recipe-form-name').value.trim(),
    category: document.getElementById('recipe-form-category').value,
    prepTime: parseInt(document.getElementById('recipe-form-prep').value) || 0,
    cookTime: parseInt(document.getElementById('recipe-form-cook').value) || 0,
    servings: parseInt(document.getElementById('recipe-form-servings').value) || 1,
    difficulty: document.getElementById('recipe-form-difficulty').value,
    image: document.getElementById('recipe-form-image').value.trim(),
    calories: parseInt(document.getElementById('recipe-form-cal').value) || 0,
    protein: parseInt(document.getElementById('recipe-form-protein').value) || 0,
    carbs: parseInt(document.getElementById('recipe-form-carbs').value) || 0,
    fat: parseInt(document.getElementById('recipe-form-fat').value) || 0,
    tags: tags,
    ingredients: ingredients,
    instructions: instructions
  };

  if (recipeId) {
    recipeData.id = recipeId;
  }

  saveRecipe(recipeData);
  closeModal(elements.recipeEditorModal);
  
  // Refresh views
  triggerRecipeRender();
  if (recipeId) {
    // If we edited from the details modal, refresh it
    openRecipeDetailModal(recipeId);
  }
}

// Recipe Detail Modal
function openRecipeDetailModal(recipeId) {
  const recipe = getRecipeById(recipeId);
  if (!recipe) return;

  populateRecipeDetail(
    recipe,
    elements.recipeDetailBody,
    // Edit Callback
    (id) => {
      closeModal(elements.recipeDetailModal);
      openRecipeEditorModal(id);
    },
    // Delete Callback
    (id) => {
      deleteRecipe(id);
      closeModal(elements.recipeDetailModal);
      triggerRecipeRender();
    },
    // Add to Planner callback
    (id) => {
      closeModal(elements.recipeDetailModal);
      activeSelectionDay = getTodayDayName();
      activeSelectionSlot = 'Dinner'; // Default slot to add
      openMealSelectorModal(id);
      
      assignMeal(activeSelectionDay, activeSelectionSlot, id);
      renderActiveTab('planner');
    }
  );

  openModal(elements.recipeDetailModal);
}

/* ==========================================================================
   MEAL PLANNER VIEW
   ========================================================================== */
function setupPlannerTabListeners() {
  elements.btnResetPlannerWeek.addEventListener('click', () => {
    if (confirm('Are you sure you want to reset the scheduled meals for the entire week?')) {
      clearMealPlan();
      triggerPlannerRender();
    }
  });

  // Meal selection list search
  elements.mealSelectorSearch.addEventListener('input', () => {
    renderMealSelectorList(elements.mealSelectorSearch.value);
  });
}

function triggerPlannerRender() {
  renderPlanner(
    elements.plannerCalendarContainer,
    // On Empty Slot Click
    (day, slot) => {
      activeSelectionDay = day;
      activeSelectionSlot = slot;
      openMealSelectorModal();
    },
    // On Scheduled Recipe Detail Click
    (recipeId) => {
      openRecipeDetailModal(recipeId);
    },
    // On Unschedule Slot Click
    (day, slot) => {
      unassignMeal(day, slot);
      triggerPlannerRender();
    }
  );
}

// Meal Selector Modal Trigger
function openMealSelectorModal() {
  elements.mealSelectorTitle.textContent = `Assign Meal`;
  elements.mealSelectorSubtitle.textContent = `Choose a recipe for ${activeSelectionDay} ${activeSelectionSlot}`;
  elements.mealSelectorSearch.value = '';
  renderMealSelectorList();
  openModal(elements.mealSelectorModal);
}

function renderMealSelectorList(searchVal = '') {
  elements.mealSelectorContainer.innerHTML = '';
  const recipes = getRecipes();

  const filtered = recipes.filter(r => 
    !searchVal || 
    r.name.toLowerCase().includes(searchVal.toLowerCase()) ||
    r.category.toLowerCase().includes(searchVal.toLowerCase())
  );

  if (filtered.length === 0) {
    elements.mealSelectorContainer.innerHTML = `<div class="empty-results-text">No matching recipes.</div>`;
    return;
  }

  filtered.forEach(recipe => {
    const row = document.createElement('div');
    row.className = 'selector-recipe-row';
    const imgUrl = recipe.image || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80';

    row.innerHTML = `
      <img class="selector-recipe-img" src="${imgUrl}" alt="${recipe.name}">
      <div class="selector-recipe-info">
        <div class="selector-recipe-name">${recipe.name}</div>
        <div class="selector-recipe-meta">${recipe.category} • ${recipe.calories} kcal</div>
      </div>
    `;

    row.addEventListener('click', () => {
      assignMeal(activeSelectionDay, activeSelectionSlot, recipe.id);
      closeModal(elements.mealSelectorModal);
      
      // Refresh according to which tab is active
      const activeTab = document.querySelector('.nav-item.active').dataset.tab;
      if (activeTab === 'planner') {
        triggerPlannerRender();
      } else {
        renderDashboardTab();
      }
    });

    elements.mealSelectorContainer.appendChild(row);
  });
}

/* ==========================================================================
   SMART GROCERY LIST VIEW
   ========================================================================== */
function setupGroceryTabListeners() {
  // Add Custom Item Form
  elements.addManualGroceryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('manual-item-name').value;
    const amount = document.getElementById('manual-item-amount').value;
    const unit = document.getElementById('manual-item-unit').value;
    const category = document.getElementById('manual-item-category').value;

    addManualItem(name, amount, unit, category);
    elements.addManualGroceryForm.reset();
    triggerGroceryRender();
  });

  // Export copy list
  elements.btnExportGrocery.addEventListener('click', () => {
    const text = exportGroceryListAsText();
    navigator.clipboard.writeText(text)
      .then(() => {
        alert('Grocery shopping list copied to clipboard!');
      })
      .catch(err => {
        console.error('Could not copy grocery list: ', err);
      });
  });

  // Clear bought
  elements.btnClearBought.addEventListener('click', () => {
    clearCheckedItems();
    triggerGroceryRender();
  });
}

function triggerGroceryRender() {
  renderGrocery(
    elements.groceryItemsContainer,
    elements.groceryTotalCount,
    elements.groceryBoughtCount,
    elements.groceryProgressFill,
    // Callback when checklist checked state toggles
    () => {
      triggerGroceryRender();
    },
    // Callback when manual item is deleted
    (itemId) => {
      deleteManualItem(itemId);
      triggerGroceryRender();
    }
  );
}

/* ==========================================================================
   NUTRITION METRICS VIEW
   ========================================================================== */
function setupNutritionTabListeners() {
  elements.targetsSettingsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const cal = parseInt(elements.formCal.value) || 2000;
    const prot = parseInt(elements.formProtein.value) || 120;
    const carb = parseInt(elements.formCarbs.value) || 230;
    const fat = parseInt(elements.formFat.value) || 65;
    const water = parseInt(elements.formWater.value) || 2500;

    saveTargets({
      calories: cal,
      protein: prot,
      carbs: carb,
      fat: fat,
      water: water
    });

    alert('Daily nutrition targets saved successfully!');
    triggerNutritionRender();
  });
}

function triggerNutritionRender() {
  renderNutritionTab({
    calBoxCurrent: elements.calBoxCurrent,
    calBoxTarget: elements.calBoxTarget,
    calBoxFill: elements.calBoxFill,
    calBoxStatus: elements.calBoxStatus,
    
    proteinBoxCurrent: elements.proteinBoxCurrent,
    proteinBoxTarget: elements.proteinBoxTarget,
    proteinBoxFill: elements.proteinBoxFill,
    proteinBoxStatus: elements.proteinBoxStatus,
    
    carbsBoxCurrent: elements.carbsBoxCurrent,
    carbsBoxTarget: elements.carbsBoxTarget,
    carbsBoxFill: elements.carbsBoxFill,
    carbsBoxStatus: elements.carbsBoxStatus,
    
    fatBoxCurrent: elements.fatBoxCurrent,
    fatBoxTarget: elements.fatBoxTarget,
    fatBoxFill: elements.fatBoxFill,
    fatBoxStatus: elements.fatBoxStatus,
    
    weeklyChart: elements.weeklyChart,
    formCal: elements.formCal,
    formProtein: elements.formProtein,
    formCarbs: elements.formCarbs,
    formFat: elements.formFat,
    formWater: elements.formWater
  });
}

/* ==========================================================================
   MODAL UTILITIES
   ========================================================================== */
function openModal(modalEl) {
  modalEl.classList.add('active');
  document.body.style.overflow = 'hidden'; // Lock background scrolling
}

function closeModal(modalEl) {
  modalEl.classList.remove('active');
  document.body.style.overflow = ''; // Unlock background scrolling
}

function setupModalDismissals() {
  const modals = document.querySelectorAll('.modal');
  modals.forEach(modal => {
    const backdrop = modal.querySelector('.modal-backdrop');
    const closeBtn = modal.querySelector('.modal-close');

    if (backdrop) {
      backdrop.addEventListener('click', () => closeModal(modal));
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeModal(modal));
    }
  });
}
