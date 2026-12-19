/**
 * Tests for linkedListProblems.js
 * Verifies the structure and validity of linked list problem definitions
 */

import { describe, it, expect } from 'vitest';
import linkedListProblems from './linkedListProblems.js';

describe('linkedListProblems', () => {
  it('should export an array of problems', () => {
    expect(Array.isArray(linkedListProblems)).toBe(true);
    expect(linkedListProblems.length).toBeGreaterThan(0);
  });

  it('should have all required fields for each problem', () => {
    linkedListProblems.forEach((problem) => {
      expect(problem).toHaveProperty('id');
      expect(problem).toHaveProperty('title');
      expect(problem).toHaveProperty('listType');
      expect(problem).toHaveProperty('difficulty');
      expect(problem).toHaveProperty('category');
      expect(problem).toHaveProperty('description');
      expect(problem).toHaveProperty('approach');
      expect(problem).toHaveProperty('code');
      expect(problem).toHaveProperty('inputFields');

      // Validate types
      expect(typeof problem.id).toBe('string');
      expect(typeof problem.title).toBe('string');
      expect(typeof problem.listType).toBe('string');
      expect(typeof problem.difficulty).toBe('string');
      expect(typeof problem.category).toBe('string');
      expect(typeof problem.description).toBe('string');
      expect(typeof problem.approach).toBe('string');
      expect(typeof problem.code).toBe('string');
      expect(Array.isArray(problem.inputFields)).toBe(true);
    });
  });

  it('should have unique problem IDs', () => {
    const ids = linkedListProblems.map(p => p.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('should have valid list types', () => {
    const validListTypes = ['singly', 'doubly', 'circular'];
    linkedListProblems.forEach((problem) => {
      expect(validListTypes).toContain(problem.listType);
    });
  });

  it('should have valid difficulty levels', () => {
    const validDifficulties = ['easy', 'medium', 'hard', 'custom'];
    linkedListProblems.forEach((problem) => {
      expect(validDifficulties).toContain(problem.difficulty);
    });
  });

  it('should have properly structured inputFields', () => {
    linkedListProblems.forEach((problem) => {
      problem.inputFields.forEach((field) => {
        expect(field).toHaveProperty('name');
        expect(field).toHaveProperty('label');
        expect(field).toHaveProperty('type');
        expect(field).toHaveProperty('defaultValue');

        expect(typeof field.name).toBe('string');
        expect(typeof field.label).toBe('string');
        expect(typeof field.type).toBe('string');
      });
    });
  });

  it('should contain singly linked list problems', () => {
    const singlyProblems = linkedListProblems.filter(p => p.listType === 'singly');
    expect(singlyProblems.length).toBeGreaterThanOrEqual(2);
  });

  it('should contain doubly linked list problem', () => {
    const doublyProblems = linkedListProblems.filter(p => p.listType === 'doubly');
    expect(doublyProblems.length).toBeGreaterThanOrEqual(1);
  });

  it('should contain algorithm problems', () => {
    const algorithmProblems = linkedListProblems.filter(p => p.category === 'algorithm');
    expect(algorithmProblems.length).toBeGreaterThanOrEqual(1);
  });

  it('should contain a reverse problem', () => {
    const reverseProblem = linkedListProblems.find(p => 
      p.id.includes('reverse') || p.title.toLowerCase().includes('reverse')
    );
    expect(reverseProblem).toBeDefined();
  });

  it('should contain a custom template', () => {
    const customProblem = linkedListProblems.find(p => p.difficulty === 'custom');
    expect(customProblem).toBeDefined();
  });

  it('should have valid code templates', () => {
    linkedListProblems.forEach((problem) => {
      // Check that code contains the solve function
      expect(problem.code).toContain('function solve');
      
      // Check that code contains return statement
      expect(problem.code).toContain('return');
      
      // Check that code uses list type parameter
      expect(problem.code).toContain(problem.listType);
    });
  });

  it('should have specific problems by ID', () => {
    const problemIds = linkedListProblems.map(p => p.id);
    
    expect(problemIds).toContain('singly-insert-delete');
    expect(problemIds).toContain('reverse-linked-list');
    expect(problemIds).toContain('detect-cycle-floyds');
    expect(problemIds).toContain('doubly-linked-list-operations');
    expect(problemIds).toContain('merge-sorted-lists');
    expect(problemIds).toContain('custom-linked-list');
  });

  it('should have cycle detection problem using Floyd\'s algorithm', () => {
    const cycleDetection = linkedListProblems.find(p => p.id === 'detect-cycle-floyds');
    expect(cycleDetection).toBeDefined();
    expect(cycleDetection.title.toLowerCase()).toContain('floyd');
    expect(cycleDetection.code).toContain('slow');
    expect(cycleDetection.code).toContain('fast');
  });

  it('should have merge sorted lists problem', () => {
    const mergeProblem = linkedListProblems.find(p => p.id === 'merge-sorted-lists');
    expect(mergeProblem).toBeDefined();
    expect(mergeProblem.inputFields.length).toBeGreaterThanOrEqual(2);
    expect(mergeProblem.code).toContain('list1');
    expect(mergeProblem.code).toContain('list2');
  });
});
