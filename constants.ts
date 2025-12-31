import { Task, Habit, Priority, Status, Category, Quote, GardenItem } from './types';

export const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Review monthly goals', category: Category.PERSONAL, priority: Priority.HIGH, status: Status.COMPLETED, dueDate: '2023-10-25' },
  { id: '2', title: 'Yoga session', category: Category.HEALTH, priority: Priority.MEDIUM, status: Status.IN_PROGRESS, dueDate: '2023-10-26' },
  { id: '3', title: 'Submit project report', category: Category.WORK, priority: Priority.HIGH, status: Status.NOT_STARTED, dueDate: '2023-10-27' },
  { id: '4', title: 'Water plants', category: Category.HOME, priority: Priority.LOW, status: Status.COMPLETED, dueDate: '2023-10-25' },
  { id: '5', title: 'Savings plan update', category: Category.FINANCE, priority: Priority.MEDIUM, status: Status.ON_HOLD, dueDate: '2023-10-30' },
  { id: '6', title: 'Grocery shopping', category: Category.HOME, priority: Priority.MEDIUM, status: Status.NOT_STARTED, dueDate: '2023-10-28' },
  { id: '7', title: 'Read 10 pages', category: Category.PERSONAL, priority: Priority.LOW, status: Status.COMPLETED, dueDate: '2023-10-25' },
  { id: '8', title: 'Morning Affirmations', category: Category.PERSONAL, priority: Priority.HIGH, status: Status.NOT_STARTED, dueDate: '2023-10-01', isRecurring: true },
];

export const INITIAL_HABITS: Habit[] = [
  { id: '1', name: 'Wake up at 6AM', emoji: '☀️', streak: 5, completedDays: [true, true, true, true, true, false, false] },
  { id: '2', name: 'No Snoozing', emoji: '⏰', streak: 3, completedDays: [false, true, true, true, false, false, false] },
  { id: '3', name: 'Drink 3L Water', emoji: '💧', streak: 12, completedDays: [true, true, true, true, true, true, true] },
  { id: '4', name: 'Gym Workout', emoji: '💪', streak: 2, completedDays: [true, false, true, false, false, false, false] },
  { id: '5', name: 'Skin Care', emoji: '✨', streak: 20, completedDays: [true, true, true, true, true, true, true] },
];

export const QUOTES: Quote[] = [
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "You are enough just as you are.", author: "Meghan Markle" },
  { text: "Keep your face always toward the sunshine—and shadows will fall behind you.", author: "Walt Whitman" },
];

export const CUTE_IMAGES = [
  'https://picsum.photos/id/1025/400/300', // Pug in blanket
  'https://picsum.photos/id/237/400/300',  // Black puppy
  'https://picsum.photos/id/169/400/300',  // Cute dog
  'https://picsum.photos/id/1074/400/300', // Lioness (cat-like)
  'https://picsum.photos/id/1084/400/300', // Walrus (cute?)
  'https://picsum.photos/id/582/400/300',  // Wolf (majestic)
];

export const GARDEN_ITEMS: GardenItem[] = [
  { id: '1', name: 'Sprout', emoji: '🌱', cost: 0, unlocked: true },
  { id: '2', name: 'Tulip', emoji: '🌷', cost: 100, unlocked: false },
  { id: '3', name: 'Sunflower', emoji: '🌻', cost: 300, unlocked: false },
  { id: '4', name: 'Rose', emoji: '🌹', cost: 600, unlocked: false },
  { id: '5', name: 'Bouquet', emoji: '💐', cost: 1000, unlocked: false },
  { id: '6', name: 'Tree', emoji: '🌳', cost: 1500, unlocked: false },
  { id: '7', name: 'Cherry Blossom', emoji: '🌸', cost: 2500, unlocked: false },
  { id: '8', name: 'Cactus', emoji: '🌵', cost: 3500, unlocked: false },
  { id: '9', name: 'Palm', emoji: '🌴', cost: 5000, unlocked: false },
];

// Helper to get random image
export const getRandomImage = () => CUTE_IMAGES[Math.floor(Math.random() * CUTE_IMAGES.length)];
export const getRandomQuote = () => QUOTES[Math.floor(Math.random() * QUOTES.length)];