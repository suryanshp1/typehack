# Contributing to TypeHack

First off, **thank you** for considering contributing to TypeHack. It's people like you that make open source such a great community!

## Getting Started

1. **Fork the repository** on GitHub.
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/your-username/typehack.git
   cd typehack
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Create a new branch** for your feature or bug fix:
   ```bash
   git checkout -b feature/my-new-feature
   ```

## Development Workflow

- We use **Vite** for local development. Start the dev server with `npm run dev`.
- **TypeScript** is strictly enforced. Ensure your code passes type validation (`npm run build` runs `tsc -b`).
- UI styling is purely **Tailwind CSS v4**. Please stick to Tailwind utility classes and native CSS custom properties defined in `index.css` rather than adding inline styles, unless absolutely necessary for frame-rate performance (e.g., in the game loop).

## How to Submit a Pull Request

1. **Commit your changes**: Ensure your commit messages are clear and descriptive.
2. **Push to the branch**:
   ```bash
   git push origin feature/my-new-feature
   ```
3. **Open a Pull Request** against the `main` branch of this repository.
4. Provide a clear description of your PR. Include screenshots if it involves visual changes.
5. Wait for a code review! Sometimes we might ask for changes before merging.

## Code of Conduct

This project and everyone participating in it is governed by a Code of Conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior.

*   Be respectful and welcoming to others.
*   Constructive criticism is welcome; personal attacks are not.
*   Focus on what is best for the community and project.

Once again, thank you for your contributions!
