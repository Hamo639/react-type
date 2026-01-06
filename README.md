# 🛍 Product Management App

![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-teal)
![License](https://img.shields.io/badge/License-MIT-green)

A **React + TypeScript + Tailwind CSS** application for managing products.  
You can **add, edit, and delete** products, with support for selecting colors and categories.

---

## 📌 Features

- Add new products with:
  - Title, description, and price
  - Product image (URL)
  - Category selection
  - Color selection
- Edit existing products easily
- Delete products with confirmation
- Modal-based UI for adding, editing, and deleting products
- Form validation before adding or editing a product
- Responsive and clean UI using Tailwind CSS

---

## ⚙️ Requirements

- Node.js >= 18
- React >= 18
- TypeScript
- Tailwind CSS

---

## 💻 Installation & Running

1. Clone the repository:

```bash
git clone <repository-url>
cd <project-folder>
-Install dependencies:
npm install
-Start the development server:
npm run dev

Product Stracture:
src/
├── components/     # Reusable components (Button, Modal, Input, Color, Menu)
├── data/           # Initial data for products, colors, and categories
├── interfaces/     # TypeScript interfaces for products and categories
├── types/          # Custom types for forms
├── validation.ts   # Form validation logic
├── App.tsx         # Main application file
