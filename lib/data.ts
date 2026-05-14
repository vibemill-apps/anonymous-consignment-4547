export const lastUpdated = "2025-04-10T14:32:00Z";

export interface Group {
  id: number;
  name: string;
  memberCount: number;
  totalExpenses: number;
  unsettled: number;
  icon: string;
}

export interface Expense {
  id: number;
  description: string;
  amount: number;
  paidBy: string;
  participants: string[];
  date: string;
  groupName: string;
  category: string;
}

export const groups: Group[] = [
  { id: 1, name: "Roommates", memberCount: 4, totalExpenses: 12450, unsettled: 120, icon: "🏠" },
  { id: 2, name: "Road Trip", memberCount: 5, totalExpenses: 6340, unsettled: 80, icon: "🚗" },
  { id: 3, name: "Weekend BBQ", memberCount: 6, totalExpenses: 2190, unsettled: 30, icon: "🍖" },
  { id: 4, name: "Work Lunch Club", memberCount: 3, totalExpenses: 1560, unsettled: 40, icon: "🍱" },
  { id: 5, name: "Birthday Party", memberCount: 8, totalExpenses: 2310, unsettled: 60, icon: "🎉" }
];

export const users: string[] = ["Alice", "Bob", "Charlie", "Diana", "Eve", "Frank"];

export const expenses: Expense[] = [
  {
    id: 1,
    description: "Weekly groceries",
    amount: 89.50,
    paidBy: "Alice",
    participants: ["Alice", "Bob", "Charlie", "Diana"],
    date: "2025-04-01",
    groupName: "Roommates",
    category: "Food"
  },
  {
    id: 2,
    description: "Uber to airport",
    amount: 34.20,
    paidBy: "Bob",
    participants: ["Bob", "Charlie", "Eve"],
    date: "2025-04-02",
    groupName: "Road Trip",
    category: "Transport"
  },
  {
    id: 3,
    description: "Pizza & drinks",
    amount: 56.00,
    paidBy: "Diana",
    participants: ["Alice", "Diana", "Eve"],
    date: "2025-04-03",
    groupName: "Weekend BBQ",
    category: "Food"
  },
  {
    id: 4,
    description: "Office coffee run",
    amount: 12.00,
    paidBy: "Charlie",
    participants: ["Charlie", "Frank"],
    date: "2025-04-04",
    groupName: "Work Lunch Club",
    category: "Beverages"
  },
  {
    id: 5,
    description: "Birthday cake",
    amount: 45.00,
    paidBy: "Eve",
    participants: ["Alice", "Bob", "Charlie", "Diana", "Eve", "Frank"],
    date: "2025-04-05",
    groupName: "Birthday Party",
    category: "Food"
  },
  {
    id: 6,
    description: "Gas for trip",
    amount: 78.00,
    paidBy: "Frank",
    participants: ["Bob", "Charlie", "Eve", "Frank"],
    date: "2025-04-06",
    groupName: "Road Trip",
    category: "Transport"
  },
  {
    id: 7,
    description: "Rent split",
    amount: 1200.00,
    paidBy: "Alice",
    participants: ["Alice", "Bob", "Charlie", "Diana"],
    date: "2025-04-01",
    groupName: "Roommates",
    category: "Housing"
  }
];
// trying
// good enough
