# COMPLETE ALL REMAINING TASKS - IMPLEMENTATION PLAN

## Priority 1: Essential (5 tasks)

### Task 9.4: Export Integration (QUICK)
- Add onExport prop to StepControls
- Add Export button with 📤 icon
- Update all 6 visualizer pages to pass onExport handler
- Wire up keyboard shortcut 'e'
- TEST: Click export, press 'e', verify modal opens

### Task 12.1: Integration Testing
- Test theme + shortcuts together
- Test search + keyboard navigation
- Test challenges + complexity viz
- Verify all modals close with Escape
- Fix any conflicts

### Task 12.2: Performance Optimization
- Lazy load Monaco Editor
- Lazy load Chart.js
- Code split routes
- Add React.lazy + Suspense
- Test bundle size reduction

### Task 12.3: Accessibility
- Add missing ARIA labels to buttons
- Test keyboard navigation (Tab order)
- Verify screen reader compatibility
- Check color contrast (WCAG AA)
- Add skip links

### Task 12.4: Mobile Testing
- Test on responsive sizes
- Fix any overflow issues
- Ensure touch targets >= 44px
- Test modals on mobile
- Verify scrolling works

## Priority 2: High Value (5 tasks - Onboarding Tour)

### Task 11.1: Setup react-joyride
npm install react-joyride

### Task 11.2-11.5: Implement tours
- Home page tour (5 steps)
- Visualizer tour (7 steps)
- LocalStorage for "seen" flag
- Manual trigger button
- Polish animations

## Priority 3: Nice-to-Have (10 tasks)

### Phase 7: Share (5 tasks)
- State encoding (JSON + base64)
- Share route /share/:type/:id
- Share modal with URL copy
- Social share buttons
- OG meta tags

### Phase 6: Learning Paths (5 tasks)
- Learning path data structure
- Path selection page
- Module progression
- Quizzes
- Certificates

---
EXECUTION STRATEGY:
1. Do Priority 1 tasks NOW (batch operations)
2. Do Priority 2 if time permits
3. Skip Priority 3 or leave for future

COMMITS:
- One feature branch per phase
- Merge to main after testing
- Push all branches to GitHub
