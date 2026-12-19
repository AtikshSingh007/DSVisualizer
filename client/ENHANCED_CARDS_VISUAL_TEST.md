# Enhanced Visualizer Cards - Visual Test Guide

## Test Scenarios

### 1. 3D Tilt Effect
**How to test:**
1. Navigate to home page (/)
2. Hover over any visualizer card
3. Move mouse cursor around within the card

**Expected behavior:**
- Card should tilt smoothly following mouse movement
- Max tilt angle: ~8 degrees
- Subtle glare effect appears on card surface
- Card scales up slightly (1.02x) on hover
- Smooth transition when mouse enters/exits

### 2. Mini SVG Previews
**How to test:**
1. Load home page
2. Observe top section of each card

**Expected behavior:**
Each card shows unique preview:
- **DP Visualizer**: Grid with colored cells and diagonal path
- **Graph Visualizer**: Connected nodes with edges
- **Tree Visualizer**: Binary tree with 7 nodes
- **Sorting Visualizer**: Bar chart with colored bars
- **Stack & Queue**: Stack (left) and Queue (right) representations
- **Linked List**: Three connected nodes with arrows

**Hover effect:**
- Preview scales up to 1.05x
- Opacity increases to 100%

### 3. Algorithm Count Badges
**How to test:**
1. Look at top-right corner of each card

**Expected behavior:**
- Badge shows algorithm count (5-10)
- Gradient background (purple to blue)
- Label reads "algos"
- Badge scales up 1.05x on card hover

**Expected counts:**
- DP Visualizer: 10 algos
- Graph Visualizer: 8 algos
- Sorting Visualizer: 7 algos
- Linked List: 6 algos
- Tree Visualizer: 6 algos
- Stack & Queue: 5 algos

### 4. Circular Progress Indicators
**How to test:**
1. Observe the circle around each card icon

**Expected behavior:**
- Purple circular ring around icon
- Currently shows 0% progress (complete ring outline)
- Ring should scale slightly on card hover
- Smooth transition animation

**Note**: Progress is set to 0% for all cards currently. When user progress tracking is implemented, the ring will fill clockwise from top.

### 5. Difficulty Distribution Chips
**How to test:**
1. Look below the card description

**Expected behavior:**
Chips show algorithm difficulty breakdown:
- **Green chips** (Easy): Light green background, green dot
- **Yellow chips** (Medium): Light yellow background, yellow dot
- **Pink chips** (Hard): Light pink background, pink dot

**Expected distributions:**
- DP: Easy: 3, Med: 5, Hard: 2
- Graph: Easy: 2, Med: 4, Hard: 2
- Tree: Easy: 2, Med: 3, Hard: 1
- Sorting: Easy: 3, Med: 3, Hard: 1
- Stack/Queue: Easy: 3, Med: 2 (no hard)
- Linked List: Easy: 2, Med: 3, Hard: 1

**Hover effect:**
- Chips translate up 2px
- Box shadow appears

### 6. Status Indicators
**How to test:**
1. Check the status text above the action buttons

**Expected behavior:**
- All cards show "● Available" in purple
- Bullet point indicator before text
- Uppercase, letter-spaced text

### 7. Action Buttons on Hover
**How to test:**
1. Hover over any card
2. Observe bottom section of card

**Expected behavior:**
- Two buttons slide up from bottom
- Opacity fades from 0 to 1
- **Launch button** (left):
  - Gradient background (purple to blue)
  - Rocket emoji 🚀
  - White text
  - Hover: lifts up 2px, stronger shadow
- **Demo button** (right):
  - Outlined style
  - Eye emoji 👁️
  - Purple text
  - Hover: fills slightly, lifts up 2px

**Navigation:**
- Launch: Goes to visualizer (e.g., /dp)
- Demo: Goes to visualizer with ?demo=true param

### 8. Card Layout and Spacing
**How to test:**
1. Load home page on different screen sizes

**Expected behavior:**
- Cards arranged in responsive grid
- Minimum card width: 250px
- Gap between cards: 1.25rem
- Maximum grid width: 900px
- Cards auto-fit based on screen width

**Responsive breakpoints:**
- Large screens: 3 cards per row
- Medium screens: 2 cards per row
- Small screens: 1 card per row

### 9. Animation Timing
**How to test:**
1. Reload home page
2. Observe cards appearing

**Expected behavior:**
- Cards fade in with staggered animation
- Delay increases by 80ms per card
- Card 1: 0ms delay
- Card 2: 80ms delay
- Card 3: 160ms delay
- etc.

### 10. Accessibility - Reduced Motion
**How to test:**
1. Enable "Reduce motion" in OS settings
   - Windows: Settings > Ease of Access > Display > Show animations
   - Mac: System Preferences > Accessibility > Display > Reduce motion
2. Reload page

**Expected behavior:**
- 3D tilt still works (user-initiated)
- No automatic animations
- No slide/fade animations on load
- Hover effects still work but no transforms
- Full functionality maintained

### 11. Gradient Effects
**How to test:**
1. Observe card top border on hover
2. Check badge backgrounds

**Expected behavior:**
- Top border: Purple to blue gradient (135deg)
- Badge: Purple to blue gradient
- Smooth opacity transition (0 to 1 on hover)

### 12. Card Elevation
**How to test:**
1. Hover over cards

**Expected behavior:**
- Border color changes from subtle to bright purple
- Glow shadow appears (purple tint)
- Card appears to lift slightly
- Smooth transition

## Browser Compatibility Tests

### Modern Browsers (Expected to work fully)
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Features to test per browser:
1. ✅ 3D transforms
2. ✅ Backdrop filter blur
3. ✅ SVG rendering
4. ✅ CSS gradients
5. ✅ Hover effects
6. ✅ Transitions
7. ✅ Vanilla Tilt library

### Mobile Testing
**Touch behavior:**
1. Tap card: Should navigate to visualizer
2. No hover effects on touch devices
3. Action buttons always visible (no hover reveal)
4. 3D tilt may not work on mobile (gyroscope disabled)

## Performance Tests

### Metrics to check:
1. **Page load time**: < 3 seconds
2. **First Contentful Paint**: < 1.5 seconds
3. **Hover responsiveness**: < 100ms
4. **Animation smoothness**: 60 FPS

### Performance monitoring:
```javascript
// In browser console:
performance.measure('cards-render');
```

### Expected results:
- No jank during hover
- Smooth 60 FPS animations
- Low CPU usage on hover
- No memory leaks after multiple hover interactions

## Visual Regression Checklist

Compare with previous design:
- ✅ All original navigation still works
- ✅ Card content is readable
- ✅ Colors match design system
- ✅ Typography is consistent
- ✅ Icons are properly sized
- ✅ Spacing is uniform

## Common Issues to Check

### Issue 1: Tilt not working
**Check:**
- vanilla-tilt installed in package.json
- No console errors
- cardRef properly attached

### Issue 2: SVG previews not visible
**Check:**
- CSS variables defined
- viewBox attributes correct
- Preview container has height

### Issue 3: Buttons not appearing on hover
**Check:**
- Z-index not being overridden
- Opacity transition working
- Pointer-events auto on hover

### Issue 4: Performance issues
**Check:**
- will-change properties
- Transform-style: preserve-3d
- Too many re-renders

## Screenshot Locations

Capture screenshots for:
1. Home page default state
2. Card hover state (each card type)
3. Action buttons visible
4. Mobile view
5. Tablet view
6. Desktop view (3 cards per row)

Save to: `client/screenshots/enhanced-cards/`

## Test Sign-off

- [ ] All 3D tilt effects working
- [ ] All 6 SVG previews rendering correctly
- [ ] Algorithm badges displaying correct counts
- [ ] Progress rings visible and responsive
- [ ] Difficulty chips showing correct distributions
- [ ] Action buttons appearing on hover
- [ ] Navigation working for all cards
- [ ] Responsive layout working on all screen sizes
- [ ] Reduced motion preferences respected
- [ ] No console errors
- [ ] Build successful
- [ ] Linting passed

**Tested by:** _________________  
**Date:** _________________  
**Browser/OS:** _________________  
**Result:** ✅ Pass / ❌ Fail
