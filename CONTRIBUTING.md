# Contributing to Tarkov Hub

Thank you for your interest in contributing to Tarkov Hub! 🎉

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/tarkov-hub.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test your changes: `pnpm dev`
6. Commit: `git commit -m "Add: your feature description"`
7. Push: `git push origin feature/your-feature-name`
8. Create a Pull Request

## Development Setup

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm tauri build

# Check Rust code
cd src-tauri && cargo check
```

## Code Style

### TypeScript/React
- Use TypeScript for all new files
- Use functional components with hooks
- Use Tailwind CSS for styling
- Follow existing code structure
- Add types for all props and functions

### Rust
- Follow Rust conventions
- Run `cargo fmt` before committing
- Run `cargo clippy` to check for issues

## Commit Messages

Use conventional commit format:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

Examples:
```
feat: add items search functionality
fix: resolve price display issue
docs: update API documentation
```

## Pull Request Process

1. Update documentation if needed
2. Add tests if applicable
3. Ensure all tests pass
4. Update CHANGELOG.md if applicable
5. Request review from maintainers

## Code of Conduct

- Be respectful and constructive
- Welcome newcomers
- Focus on what is best for the community
- Show empathy towards others

## Questions?

Feel free to open an issue for any questions or concerns!

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
