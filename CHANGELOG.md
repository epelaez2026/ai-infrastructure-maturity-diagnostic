# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [V1.1] - 2026-07-11

### Added
- Persistent DXC-branded header with icon-based navigation menu
- Submenu bar with three items (Self-Diagnostic, ClearFoundation Assessment, FAQs)
- Mobile-responsive hamburger menu (< 900px breakpoint)
- Sticky header and submenu that persist across all pages
- Dark mode support via prefers-color-scheme media query
- Keyboard accessibility (Tab, Shift+Tab, Enter, Escape)
- Scrollable main content area below fixed header/submenu

### Changed
- Refactored App.tsx to use LayoutWrapper component
- Updated layout structure for better scrolling experience
- Improved spacing and padding for content area

### Known Limitations
- Icon menu dropdowns not yet implemented (v1.2 feature)
- ClearFoundation Assessment and FAQs pages are placeholders
- PDF report download not yet implemented
