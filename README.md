# 📑 JSON to TypeScript Generator

> Visual JSON-to-TypeScript interface generator. Paste raw JSON logs, configure custom base interface names, and compile structured interfaces recursively with one-click copy actions.

**JSON to TypeScript Generator** is a zero-dependency, pure client-side utility designed to handle types boilerplate creation. It compiles parsed keys recursively, maps arrays variables types, maps child interfaces on top levels, and exports types templates.

---

## ⭐ Why Star This Project?
If you're using this tool to compile API response declarations, design database schema types, or eliminate TS typing boilerplates, **please give it a star!** Your star helps show appreciation and keeps the repository active.

---

## ✨ Features

- ⚙️ **Recursive Nesting Compiler**: Compiles nested object logs into child TypeScript interfaces recursively.
- 📐 **Array Typings Parser**: Inspects list values to output typed arrays (e.g. `User[]`, `string[]`, `any[]`).
- 🛠️ **Base Naming Adjusts**: Rename root interface references dynamically (e.g. `UserResponse`).
- 📋 **TypeScript Export**: One-click actions to copy compiled type sheets.
- 🔒 **100% Client-Side**: Safe schemas conversions. JSON inputs never upload to external servers.

---

## 🚀 Quick Start (Run Locally)

Since JSON to TypeScript Generator is a static single-page app, you can run it locally in seconds:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/bruh74392-collab/json-to-typescript.git
   cd json-to-typescript
   ```

2. **Open in browser**:
   Simply open `index.html` directly in your browser:
   ```bash
   # On macOS
   open index.html
   ```

3. **Or run with a local server (Optional)**:
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000`.

---

## 🛠️ Built With

- **HTML5 native JSON engine**: Verify syntax logs.
- **Vanilla ES6+ JavaScript**: Recursive object deconstructors and typings converters.

---

## 📄 License

MIT License. Feel free to modify and share!
