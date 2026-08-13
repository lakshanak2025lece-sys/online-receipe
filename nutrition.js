let targets = {};
let waterLogged = 0; // tracked for the current day

function initNutrition() {
  // Load nutrition targets
  const storedTargets = localStorage.getItem('nourish_targets');
  if (storedTargets) {
    targets = JSON.parse(storedTargets);
  } else {
    targets = { ...DEFAULT_NUTRITION_TARGETS };
    saveTargetsToStorage();
  }

  // Load water intake for today
  const todayStr = getTodayDateString();
  const storedWater = localStorage.getItem('nourish_water');
  if (storedWater) {
    const data = JSON.parse(storedWater);
    if (data.date === todayStr) {
      waterLogged = data.amount || 0;
    } else {
      waterLogged = 0;
      saveWaterToStorage();
    }
  } else {
    waterLogged = 0;
    saveWaterToStorage();
  }
}

function getTargets() {
  return targets;
}

function getWaterLogged() {
  return waterLogged;
}

function saveTargets(newTargets) {
  targets = { ...targets, ...newTargets };
  saveTargetsToStorage();
  return targets;
}

function saveTargetsToStorage() {
  localStorage.setItem('nourish_targets', JSON.stringify(targets));
}

function getTodayDateString() {
  return new Date().toISOString().split('T')[0];
}

function saveWaterToStorage() {
  const todayStr = getTodayDateString();
  localStorage.setItem('nourish_water', JSON.stringify({
    date: todayStr,
    amount: waterLogged
  }));
}

function addWater(amount) {
  waterLogged += amount;
  if (waterLogged < 0) waterLogged = 0;
  saveWaterToStorage();
  return waterLogged;
}

function resetWater() {
  waterLogged = 0;
  saveWaterToStorage();
  return waterLogged;
}

// Calculate total nutrition for a specific day
function calculateDayNutrition(day) {
  const mealPlan = getMealPlan();
  const dayPlan = mealPlan[day] || { Breakfast: null, Lunch: null, Dinner: null, Snacks: null };
  
  const totals = { calories: 0, protein: 0, carbs: 0, fat: 0 };
  
  Object.keys(dayPlan).forEach(slot => {
    const recipeId = dayPlan[slot];
    if (recipeId) {
      const recipe = getRecipeById(recipeId);
      if (recipe) {
        totals.calories += recipe.calories || 0;
        totals.protein += recipe.protein || 0;
        totals.carbs += recipe.carbs || 0;
        totals.fat += recipe.fat || 0;
      }
    }
  });
  
  return totals;
}

// Helper to get day name of today (e.g. "Monday")
function getTodayDayName() {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[new Date().getDay()];
}

// Update dashboard metrics (rings, bars, text)
function updateDashboardMetrics(elements) {
  const today = getTodayDayName();
  const todayNutrition = calculateDayNutrition(today);
  
  // 1. Update text fields
  if (elements.calCount) elements.calCount.textContent = todayNutrition.calories;
  if (elements.proteinProgress) elements.proteinProgress.textContent = `${todayNutrition.protein}g / ${targets.protein}g`;
  if (elements.carbsProgress) elements.carbsProgress.textContent = `${todayNutrition.carbs}g / ${targets.carbs}g`;
  if (elements.fatProgress) elements.fatProgress.textContent = `${todayNutrition.fat}g / ${targets.fat}g`;

  // 2. Calorie progress ring offset
  if (elements.calRing) {
    const radius = 50;
    const circumference = 2 * Math.PI * radius; // ~314.16
    const pct = targets.calories > 0 ? Math.min(todayNutrition.calories / targets.calories, 1) : 0;
    const offset = circumference - (pct * circumference);
    elements.calRing.style.strokeDashoffset = offset;
  }

  // 3. Mini Progress Bar
  const calPct = targets.calories > 0 ? Math.round((todayNutrition.calories / targets.calories) * 100) : 0;
  if (elements.calPercentText) elements.calPercentText.textContent = `${calPct}%`;
  if (elements.calBarFill) {
    elements.calBarFill.style.width = `${Math.min(calPct, 100)}%`;
    if (calPct > 100) {
      elements.calBarFill.style.backgroundColor = 'var(--danger-color)';
    } else {
      elements.calBarFill.style.backgroundColor = 'var(--accent-primary)';
    }
  }

  // 4. Update Water Glass Display
  if (elements.waterFillLevel) {
    const waterPct = targets.water > 0 ? Math.min((waterLogged / targets.water) * 100, 100) : 0;
    elements.waterFillLevel.style.height = `${waterPct}%`;
  }
  if (elements.waterValText) elements.waterValText.textContent = `${waterLogged} ml`;
  if (elements.waterGoalText) elements.waterGoalText.textContent = `Goal: ${targets.water} ml`;
}

// Render nutrition tab progress boxes & weekly chart
function renderNutritionTab(elements) {
  const today = getTodayDayName();
  const todayNutrition = calculateDayNutrition(today);

  // Update box values & fill bars
  const fillMetric = (curr, target, fillEl, valCurrent, valTarget, statusEl) => {
    valCurrent.textContent = curr;
    valTarget.textContent = target;
    const pct = target > 0 ? Math.round((curr / target) * 100) : 0;
    fillEl.style.width = `${Math.min(pct, 100)}%`;
    statusEl.textContent = `${pct}% of daily target reached`;
    if (pct > 100) {
      fillEl.style.backgroundColor = 'var(--danger-color)';
    }
  };

  if (elements.calBoxCurrent) {
    fillMetric(
      todayNutrition.calories, 
      targets.calories, 
      elements.calBoxFill, 
      elements.calBoxCurrent, 
      elements.calBoxTarget, 
      elements.calBoxStatus
    );
  }
  if (elements.proteinBoxCurrent) {
    fillMetric(
      todayNutrition.protein, 
      targets.protein, 
      elements.proteinBoxFill, 
      elements.proteinBoxCurrent, 
      elements.proteinBoxTarget, 
      elements.proteinBoxStatus
    );
    elements.proteinBoxFill.style.backgroundColor = 'var(--protein-color)';
  }
  if (elements.carbsBoxCurrent) {
    fillMetric(
      todayNutrition.carbs, 
      targets.carbs, 
      elements.carbsBoxFill, 
      elements.carbsBoxCurrent, 
      elements.carbsBoxTarget, 
      elements.carbsBoxStatus
    );
    elements.carbsBoxFill.style.backgroundColor = 'var(--carbs-color)';
  }
  if (elements.fatBoxCurrent) {
    fillMetric(
      todayNutrition.fat, 
      targets.fat, 
      elements.fatBoxFill, 
      elements.fatBoxCurrent, 
      elements.fatBoxTarget, 
      elements.fatBoxStatus
    );
    elements.fatBoxFill.style.backgroundColor = 'var(--fat-color)';
  }

  // Draw weekly chart
  if (elements.weeklyChart) {
    elements.weeklyChart.innerHTML = '';
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const shortDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    days.forEach((day, index) => {
      const dayNut = calculateDayNutrition(day);
      const dayCals = dayNut.calories;
      const pct = targets.calories > 0 ? (dayCals / targets.calories) * 100 : 0;
      
      const wrapper = document.createElement('div');
      wrapper.className = 'chart-bar-wrapper';
      wrapper.innerHTML = `
        <span class="chart-bar-val">${dayCals}</span>
        <div class="chart-bar-container">
          <div class="chart-bar-fill ${pct > 100 ? 'overflow' : ''}" style="height: ${Math.min(pct, 120)}%"></div>
        </div>
        <span class="chart-bar-day">${shortDays[index]}</span>
      `;
      elements.weeklyChart.appendChild(wrapper);
    });
  }

  // Pre-fill target forms
  if (elements.formCal) elements.formCal.value = targets.calories;
  if (elements.formProtein) elements.formProtein.value = targets.protein;
  if (elements.formCarbs) elements.formCarbs.value = targets.carbs;
  if (elements.formFat) elements.formFat.value = targets.fat;
  if (elements.formWater) elements.formWater.value = targets.water;
}
