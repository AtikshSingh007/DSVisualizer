# Linked List Page - Manual Test Checklist

## Test Date: [Current Date]

### 1. Page Load Test
- [ ] Navigate to `http://localhost:5173/DSVisualizer/linked-list`
- [ ] Page loads without console errors
- [ ] Navbar shows "Linked List" link
- [ ] Navbar "Linked List" link is highlighted/active

### 2. Layout Test
- [ ] Left sidebar is visible with "Linked List" header
- [ ] List type selector is visible with 3 buttons:
  - Singly Linked List (→)
  - Doubly Linked List (⇄)
  - Circular Linked List (↻)
- [ ] "Custom Code" option is visible
- [ ] 4 problem cards are visible (insert-operations, delete-operations, reverse-list, detect-cycle)
- [ ] Code editor is visible
- [ ] Input panel is visible on the right
- [ ] Visualization canvas area is visible below

### 3. List Type Selector Test
- [ ] Default selection is "Singly Linked List"
- [ ] Clicking "Doubly Linked List" highlights it
- [ ] Clicking "Circular Linked List" highlights it
- [ ] Active button has purple highlight

### 4. Problem Selection Test
- [ ] "Custom Code" is selected by default
- [ ] Clicking each problem card loads its content
- [ ] Active problem has purple highlight and glow
- [ ] Problem title and description appear in visualization area

### 5. Code Editor Test
- [ ] Custom starter code is loaded by default
- [ ] Code editor is editable
- [ ] Code contains example linked list operations

### 6. Input Panel Test
- [ ] "Initial Values" input field is visible
- [ ] Default value is "1,2,3,4,5"
- [ ] Input field is editable

### 7. Step Controls Test
- [ ] Step controls toolbar is visible
- [ ] Play, pause, step forward, step back, reset buttons are visible
- [ ] Speed slider is visible
- [ ] "Visualize" button is visible

### 8. Visualize Button Test
- [ ] Clicking "Visualize" shows error message: "Linked list tracer not yet implemented..."
- [ ] Error banner appears with orange/pink styling
- [ ] Empty state shows before clicking Visualize

### 9. Navigation Test
- [ ] Clicking "Home" in navbar navigates to home page
- [ ] Navigating back to "Linked List" restores the page state
- [ ] Browser back/forward buttons work correctly

### 10. Responsive Test
- [ ] Sidebar is visible on desktop
- [ ] All buttons are clickable
- [ ] No layout overflow issues

## Expected Results
- ✅ All UI elements render correctly
- ✅ List type selector works
- ✅ Problem selection works
- ✅ Code editor is functional
- ✅ Input panel is functional
- ✅ Error message appears when clicking Visualize (expected behavior until tracer is implemented)
- ✅ Navigation works
- ✅ No console errors (except expected tracer not implemented message)

## Notes
- The page is a complete structural implementation
- LinkedListCanvas component integration is pending (placeholder shown)
- linkedListTracer integration is pending (error message expected)
- This matches the task requirement: "ready for LinkedListCanvas and linkedListTracer integration"
