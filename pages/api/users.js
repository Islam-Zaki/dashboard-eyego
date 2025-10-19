// pages/api/users.js

export default function handler(req, res) {
  const users = [
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice@example.com",
      role: "Admin",
      department: "Sales",
      status: "Active",
      age: 29,
      joinDate: "2023-05-12",
      country: "USA",
    },
    {
      id: 2,
      name: "Bob Smith",
      email: "bob@example.com",
      role: "User",
      department: "Marketing",
      status: "Inactive",
      age: 34,
      joinDate: "2022-11-20",
      country: "UK",
    },
    {
      id: 3,
      name: "Charlie Brown",
      email: "charlie@example.com",
      role: "Support",
      department: "Engineering",
      status: "Active",
      age: 41,
      joinDate: "2021-09-10",
      country: "Canada",
    },
    {
      id: 4,
      name: "Dana Lee",
      email: "dana@example.com",
      role: "Manager",
      department: "HR",
      status: "Pending",
      age: 26,
      joinDate: "2024-02-01",
      country: "Germany",
    },
    {
      id: 5,
      name: "Ethan Clark",
      email: "ethan@example.com",
      role: "User",
      department: "Sales",
      status: "Active",
      age: 31,
      joinDate: "2023-09-14",
      country: "USA",
    },
  ];

  res.status(200).json(users);
}
