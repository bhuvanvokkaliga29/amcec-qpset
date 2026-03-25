export interface User {
  id: number;
  username: string;
  password: string;
  role: 'controller' | 'faculty';
  name: string;
  title?: string;
  subject?: string;
  subjectCode?: string;
}

export interface Assignment {
  id: number;
  facultyId: number;
  subject: string;
  subjectCode: string;
  examType: string;
  semester: string;
  scheme: string;
  dueDate: string;
  status: 'Pending' | 'Submitted' | 'Approved' | 'Revision Required';
  assignedDate: string;
  instructions?: string;
  revisionComment?: string;
}

export interface Notification {
  id: number;
  userId: number;
  message: string;
  date: string;
  read: boolean;
}

export interface QuestionItem {
  id: string;
  text: string;
  marks: number;
  bloomsLevel: string;
  coMapping: string;
}

export interface ModuleData {
  id: number;
  title: string;
  questions: {
    q1a: QuestionItem;
    q1b: QuestionItem;
    q2a: QuestionItem;
    q2b: QuestionItem;
  };
}

export const users: User[] = [
  { id: 1, username: 'controller', password: 'amcec@2024', role: 'controller', name: 'Dr. Nandeeswar S B', title: 'Controller of Examinations' },
  { id: 2, username: 'swati', password: 'faculty@123', role: 'faculty', name: 'Prof. Swati', subject: 'Data Structures & Algorithms', subjectCode: '21CS32' },
  { id: 3, username: 'ramakrishna', password: 'faculty@123', role: 'faculty', name: 'Prof. Ram Krishna', subject: 'Database Management Systems', subjectCode: '21CS42' },
  { id: 4, username: 'kavya', password: 'faculty@123', role: 'faculty', name: 'Prof. Kavya', subject: 'Machine Learning', subjectCode: '21CS52' },
  { id: 5, username: 'srinivas', password: 'faculty@123', role: 'faculty', name: 'Prof. Srinivas', subject: 'Computer Networks', subjectCode: '21CS44' },
  { id: 6, username: 'anilkumar', password: 'faculty@123', role: 'faculty', name: 'Prof. Anil Kumar', subject: 'Operating Systems', subjectCode: '21CS43' },
  { id: 7, username: 'ramani', password: 'faculty@123', role: 'faculty', name: 'Prof. Ramani', subject: 'Engineering Mathematics', subjectCode: '21MAT31' },
];

export const initialAssignments: Assignment[] = [
  { id: 1, facultyId: 2, subject: 'Data Structures & Algorithms', subjectCode: '21CS32', examType: 'Internal Assessment (40 Marks)', semester: '3rd Semester', scheme: '2021 Scheme', dueDate: '2025-03-30', status: 'Submitted', assignedDate: '2025-03-10', instructions: 'Follow VTU format. Cover modules 1 and 2.' },
  { id: 2, facultyId: 3, subject: 'Database Management Systems', subjectCode: '21CS42', examType: 'End Semester Exam (100 Marks)', semester: '4th Semester', scheme: '2021 Scheme', dueDate: '2025-04-05', status: 'Pending', assignedDate: '2025-03-12', instructions: 'Include ER diagram questions.' },
  { id: 3, facultyId: 4, subject: 'Machine Learning', subjectCode: '21CS52', examType: 'End Semester Exam (100 Marks)', semester: '5th Semester', scheme: '2022 Scheme', dueDate: '2025-04-05', status: 'Revision Required', assignedDate: '2025-03-12', instructions: 'Focus on supervised learning topics.', revisionComment: 'Please add more L3 application-level questions on regression.' },
  { id: 4, facultyId: 5, subject: 'Computer Networks', subjectCode: '21CS44', examType: 'End Semester Exam (100 Marks)', semester: '4th Semester', scheme: '2021 Scheme', dueDate: '2025-04-10', status: 'Pending', assignedDate: '2025-03-15' },
  { id: 5, facultyId: 6, subject: 'Operating Systems', subjectCode: '21CS43', examType: 'Internal Assessment (40 Marks)', semester: '4th Semester', scheme: '2021 Scheme', dueDate: '2025-04-08', status: 'Approved', assignedDate: '2025-03-08' },
  { id: 6, facultyId: 7, subject: 'Engineering Mathematics', subjectCode: '21MAT31', examType: 'End Semester Exam (100 Marks)', semester: '3rd Semester', scheme: '2021 Scheme', dueDate: '2025-04-12', status: 'Approved', assignedDate: '2025-03-05' },
];

export const initialNotifications: Notification[] = [
  { id: 1, userId: 2, message: 'New assignment: Data Structures — Internal Exam — Due: 30 March 2025', date: '2025-03-10', read: false },
  { id: 2, userId: 4, message: 'Controller requested revision on your ML paper: Please add more L3 questions.', date: '2025-03-20', read: false },
  { id: 3, userId: 1, message: 'Prof. Swati has submitted the Data Structures question paper.', date: '2025-03-18', read: false },
  { id: 4, userId: 1, message: "Prof. Kavya's ML paper is pending review — due in 2 days.", date: '2025-03-19', read: true },
  { id: 5, userId: 1, message: 'Prof. Anil Kumar\'s OS paper has been approved.', date: '2025-03-16', read: true },
];

export const sampleModules: ModuleData[] = [
  {
    id: 1, title: 'Introduction to Data Structures',
    questions: {
      q1a: { id: 'm1q1a', text: 'Define abstract data types. List and explain the characteristics of ADTs.', marks: 5, bloomsLevel: 'L1', coMapping: 'CO1' },
      q1b: { id: 'm1q1b', text: 'Implement a stack using arrays and demonstrate push, pop, and peek operations with an example.', marks: 10, bloomsLevel: 'L3', coMapping: 'CO1' },
      q2a: { id: 'm1q2a', text: 'Explain the difference between linear and non-linear data structures with examples.', marks: 5, bloomsLevel: 'L2', coMapping: 'CO1' },
      q2b: { id: 'm1q2b', text: 'Design a queue system for a hospital using circular queue. Show enqueue and dequeue operations.', marks: 10, bloomsLevel: 'L5', coMapping: 'CO2' },
    }
  },
  {
    id: 2, title: 'Linked Lists',
    questions: {
      q1a: { id: 'm2q1a', text: 'List the advantages and disadvantages of linked lists over arrays.', marks: 5, bloomsLevel: 'L2', coMapping: 'CO2' },
      q1b: { id: 'm2q1b', text: 'Write a C program to insert a node at a given position in a doubly linked list.', marks: 10, bloomsLevel: 'L3', coMapping: 'CO2' },
      q2a: { id: 'm2q2a', text: 'Define circular linked list and state its applications.', marks: 5, bloomsLevel: 'L1', coMapping: 'CO2' },
      q2b: { id: 'm2q2b', text: 'Analyze the time complexity of insertion and deletion in singly, doubly, and circular linked lists.', marks: 10, bloomsLevel: 'L4', coMapping: 'CO3' },
    }
  },
  {
    id: 3, title: 'Trees and Binary Trees',
    questions: {
      q1a: { id: 'm3q1a', text: 'Define a binary tree. List the properties of a complete binary tree.', marks: 5, bloomsLevel: 'L1', coMapping: 'CO3' },
      q1b: { id: 'm3q1b', text: 'Construct a binary search tree for the following data: 50, 30, 70, 20, 40, 60, 80. Perform inorder, preorder, and postorder traversals.', marks: 10, bloomsLevel: 'L3', coMapping: 'CO3' },
      q2a: { id: 'm3q2a', text: 'Explain the concept of AVL trees and the need for balancing.', marks: 5, bloomsLevel: 'L2', coMapping: 'CO3' },
      q2b: { id: 'm3q2b', text: 'Evaluate the efficiency of BST vs AVL tree for search operations with suitable examples.', marks: 10, bloomsLevel: 'L5', coMapping: 'CO4' },
    }
  },
  {
    id: 4, title: 'Graphs',
    questions: {
      q1a: { id: 'm4q1a', text: 'Define graph and explain the types of graph representations.', marks: 5, bloomsLevel: 'L2', coMapping: 'CO4' },
      q1b: { id: 'm4q1b', text: 'Apply BFS and DFS algorithms on a given graph and show the traversal order.', marks: 10, bloomsLevel: 'L3', coMapping: 'CO4' },
      q2a: { id: 'm4q2a', text: 'State the differences between BFS and DFS traversal techniques.', marks: 5, bloomsLevel: 'L2', coMapping: 'CO4' },
      q2b: { id: 'm4q2b', text: "Find the shortest path using Dijkstra's algorithm for a weighted graph with 6 vertices.", marks: 10, bloomsLevel: 'L4', coMapping: 'CO5' },
    }
  },
  {
    id: 5, title: 'Sorting and Hashing',
    questions: {
      q1a: { id: 'm5q1a', text: 'List and compare the time complexities of various sorting algorithms.', marks: 5, bloomsLevel: 'L2', coMapping: 'CO5' },
      q1b: { id: 'm5q1b', text: 'Sort the array [38, 27, 43, 3, 9, 82, 10] using merge sort. Show all intermediate steps.', marks: 10, bloomsLevel: 'L3', coMapping: 'CO5' },
      q2a: { id: 'm5q2a', text: 'Explain hash functions and collision resolution techniques.', marks: 5, bloomsLevel: 'L2', coMapping: 'CO5' },
      q2b: { id: 'm5q2b', text: 'Create a hash table of size 10 using chaining for the keys: 12, 22, 32, 42, 52, 15, 25. Analyze the load factor.', marks: 10, bloomsLevel: 'L6', coMapping: 'CO5' },
    }
  },
];
