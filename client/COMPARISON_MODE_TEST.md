# Comparison Mode - Manual Test Guide

## Test Checklist

### ✅ Task 3.1: Page Structure
- [ ] Navigate to `/compare` route
- [ ] Verify "Compare" link appears in navbar
- [ ] Check split-view layout displays properly
- [ ] Verify algorithm selector dropdowns work
- [ ] Confirm input array field accepts values
- [ ] Test responsive layout on mobile/tablet

### ✅ Task 3.2: Split-View Visualization
- [ ] Run comparison with two algorithms
- [ ] Verify left and right panels show visualizations
- [ ] Check both canvases update during playback
- [ ] Test synchronized scrolling (when enabled)
- [ ] Verify empty states show before running
- [ ] Check responsive split view on smaller screens

### ✅ Task 3.3: Synchronized Playback Controls
- [ ] Click play button - both visualizations should advance together
- [ ] Test pause button stops both
- [ ] Use step forward/backward - both should move in sync
- [ ] Try reset button - both should return to start
- [ ] Change playback speed - should affect both
- [ ] Toggle sync mode off - verify controls still work
- [ ] Check progress bar updates correctly

### ✅ Task 3.4: Comparison Metrics Panel
- [ ] Verify metrics panel appears after running comparison
- [ ] Check comparisons count displays for both algorithms
- [ ] Check swaps count displays for both algorithms
- [ ] Check array accesses displays for both algorithms
- [ ] Verify total steps count is accurate
- [ ] Check time/space complexity shows correctly
- [ ] Verify winner highlighting (green) for lower counts
- [ ] Check overall winner badge displays
- [ ] Verify metrics update are accurate

### ✅ Task 3.5: Testing & Polish

#### Algorithm Combinations to Test:
1. **Bubble Sort vs Quick Sort**
   - Input: `[64, 34, 25, 12, 22, 11, 90]`
   - Expected: Quick Sort should have fewer operations
   
2. **Selection Sort vs Insertion Sort**
   - Input: `[5, 2, 8, 1, 9]`
   - Expected: Both complete successfully
   
3. **Merge Sort vs Heap Sort**
   - Input: `[12, 11, 13, 5, 6, 7]`
   - Expected: Both show different step counts
   
4. **Bubble Sort vs Merge Sort**
   - Input: `[38, 27, 43, 3, 9, 82, 10]`
   - Expected: Merge Sort significantly faster

#### Edge Cases to Test:
- [ ] Empty array: Should show error message
- [ ] Single element: `[42]` - Should complete instantly
- [ ] Already sorted: `[1, 2, 3, 4, 5]` - Should handle efficiently
- [ ] Reverse sorted: `[5, 4, 3, 2, 1]` - Should sort correctly
- [ ] Duplicates: `[5, 2, 8, 2, 9, 1, 5]` - Should handle duplicates
- [ ] Large array (50+ elements): Should show warning
- [ ] Negative numbers: `[-5, 3, -1, 8, -2]` - Should work
- [ ] Same algorithm on both sides: Should show identical results

#### Loading States:
- [ ] Click "Compare Algorithms" - should show "Running..." text
- [ ] Button should be disabled while loading
- [ ] Loading should complete within reasonable time

#### UI/UX Polish:
- [ ] Smooth transitions when elements appear/disappear
- [ ] Hover effects on buttons and cards work
- [ ] Colors are consistent with theme
- [ ] Dark mode support (if applicable)
- [ ] Mobile responsive design works
- [ ] No layout shifts during playback
- [ ] Error messages are clear and helpful
- [ ] Info panel guides users on first visit

## Performance Verification

### Expected Results:
1. **Bubble Sort (n=7)**
   - Comparisons: ~21
   - Swaps: Variable (depends on input)
   - Time: O(n²)

2. **Quick Sort (n=7)**
   - Comparisons: ~12-15
   - Swaps: Variable
   - Time: O(n log n)

3. **Merge Sort (n=7)**
   - Comparisons: ~12-14
   - Time: O(n log n)
   - Space: O(n)

## Browser Compatibility
- [ ] Chrome/Edge (Latest)
- [ ] Firefox (Latest)
- [ ] Safari (if available)
- [ ] Mobile browsers

## Accessibility
- [ ] Keyboard navigation works
- [ ] Focus states are visible
- [ ] Labels are clear and descriptive
- [ ] Color contrast meets standards

## Known Issues
- None identified

## Sign-off
- [ ] All features working as expected
- [ ] No console errors
- [ ] Performance is acceptable
- [ ] UI is polished and intuitive

**Tester:** _______________
**Date:** _______________
**Status:** _______________
