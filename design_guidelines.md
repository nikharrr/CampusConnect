# LMS Frontend Design Guidelines

## Design Approach: Material-Inspired Educational Platform

**Rationale**: This LMS is a utility-focused, information-dense application where clarity, efficiency, and hierarchy are paramount. Following Material Design principles with educational platform best practices (inspired by Google Classroom, Canvas, Moodle modernization).

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 220 90% 56% (Deep Blue - trust, academia)
- Primary Hover: 220 90% 48%
- Secondary: 280 60% 58% (Purple - creativity, learning)
- Background: 0 0% 98% (Soft white)
- Surface: 0 0% 100% (Pure white cards)
- Text Primary: 220 20% 18%
- Text Secondary: 220 15% 45%
- Success: 142 71% 45% (Green - completed/present)
- Warning: 38 92% 50% (Orange - pending)
- Error: 0 84% 60% (Red - absent/overdue)

**Dark Mode:**
- Primary: 220 85% 65%
- Primary Hover: 220 85% 55%
- Secondary: 280 55% 65%
- Background: 220 18% 12%
- Surface: 220 15% 16%
- Text Primary: 0 0% 95%
- Text Secondary: 220 10% 70%

### B. Typography

**Font Families** (Google Fonts):
- Primary: 'Inter' - Clean, modern, excellent readability
- Headings: 'Inter' with varied weights (600-700)
- Data/Numbers: 'DM Mono' for attendance percentages, marks

**Scale**:
- Hero/Dashboard Title: text-4xl (36px) font-bold
- Section Headers: text-2xl (24px) font-semibold
- Card Titles: text-lg (18px) font-semibold
- Body Text: text-base (16px) font-normal
- Captions/Meta: text-sm (14px) text-secondary
- Data Points: text-xl (20px) font-mono for emphasis

### C. Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20
- Card padding: p-6
- Section spacing: space-y-8
- Dashboard gaps: gap-6
- Content margins: my-12
- Container max-width: max-w-7xl

**Grid System**:
- Dashboard tiles: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Course cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Content tabs: Horizontal tab bar with 4-column layout for course details

---

## Component Library

### D1. Dashboard Tiles
**Design**: Elevated cards with hover states and icon+label pattern
- Card style: Rounded-lg (8px), shadow-md, border border-gray-200/50
- Height: min-h-[160px] for consistency
- Icon placement: Top-left or centered with 48px size, primary color
- Title: text-xl font-semibold, mb-3
- Description: text-sm text-secondary, 2 lines max
- Hover: translate-y-[-4px] transition, shadow-lg
- Visual indicator: Small badge showing count (e.g., "3 new notices")

**Tile Categories**:
1. Notice Board (Bell icon) - Blue accent
2. Courses (Book icon) - Purple accent
3. Reports (Chart icon) - Teal accent
4. Faculty (Users icon) - Orange accent
5. Assignments (Clipboard icon) - Red accent

### D2. Navigation
**Sidebar Navigation** (Desktop):
- Fixed left sidebar, w-64, bg-surface
- Logo at top with institution name
- Menu items: py-3 px-4, rounded-md hover:bg-primary/10
- Active state: bg-primary/15, border-l-4 border-primary
- User profile at bottom with avatar + name

**Top Bar** (Mobile):
- Hamburger menu (left)
- App title (center)
- Profile icon (right)
- Sticky position with shadow on scroll

### D3. Course Cards
**Layout**: Horizontal card on desktop, stacked on mobile
- Left section: Course thumbnail/icon (120px × 120px)
- Right section: Course code, name, instructor, progress bar
- Progress indicator: Circular progress showing completion %
- Quick stats: Attendance %, Assignments due
- Action button: "View Course" - primary button, right-aligned

### D4. Course Detail Tabs
**Tab Navigation**:
- Horizontal scrollable tabs on mobile
- Fixed tabs on desktop: Materials | Attendance | Marks | Syllabus
- Active tab: border-b-3 border-primary, font-semibold
- Tab content: Fade-in transition (300ms)

**Materials Section**:
- File list with icons (PDF, DOC, PPT color-coded)
- Download button with size indicator
- Upload date and uploader name
- Search and filter by type

**Attendance Section**:
- Monthly calendar view with color coding (green=present, red=absent, gray=holiday)
- Percentage bar chart by month
- Overall attendance: Large circular progress indicator
- Detailed table view toggle

**Marks Section**:
- Assignment/exam list with marks distribution
- Grade visualization: Horizontal bar charts
- Comparison with class average (optional toggle)
- Semester selector dropdown

### D5. Forms & Inputs
**Style**: Outlined inputs with labels
- Input fields: border-2 border-gray-300, rounded-md, px-4 py-3
- Focus state: border-primary, ring-2 ring-primary/20
- Labels: text-sm font-medium mb-2
- Error state: border-error, text-error helper text
- File upload: Drag-and-drop zone with dotted border, hover:bg-primary/5

### D6. Data Tables
**Design**: Striped rows with hover highlighting
- Header: bg-gray-100 (light) / bg-surface+10% (dark), font-semibold
- Rows: Even rows bg-gray-50/50, hover:bg-primary/5
- Cell padding: px-6 py-4
- Pagination: Bottom-center with page numbers

### D7. Notice Board
**Card Layout**:
- Priority indicator: Left border (4px) - Red (urgent), Orange (important), Blue (info)
- Header: Title + timestamp + author
- Body: Preview text (3 lines) with "Read more" expansion
- Attachment indicator: Paperclip icon with count
- Pinned notices: Star icon, sticky to top

### D8. Assignment Submission
**Upload Interface**:
- File drop zone: Large dashed border area, 200px height
- Progress bar during upload
- Status badges: Submitted (green), Pending (orange), Overdue (red)
- Deadline countdown: Prominent display with urgency color coding

---

## Visual Enhancements

### E1. Illustrations & Images
**Hero Section** (Dashboard): 
- No large hero image
- Instead: Welcome banner with student name, current semester info, and quick stats

**Placeholder States**:
- Empty states with minimal line illustrations (undraw.co style)
- "No assignments yet" - Student studying illustration
- "No materials uploaded" - Book stack illustration

**Course Thumbnails**:
- Generated gradients based on course code
- Subject icons overlay (Science beaker, Math symbols, etc.)

### E2. Iconography
**Library**: Heroicons (outline for inactive, solid for active states)
- Consistent 24px size throughout
- Primary color for active/important icons
- Gray for neutral/inactive states

### E3. Micro-interactions
**Minimal Animations**:
- Card hover: Subtle lift (4px) with shadow increase
- Button press: scale-95 on active
- Tab switch: 200ms fade transition
- Loading states: Skeleton screens (shimmer effect)
- Success actions: Green checkmark micro-animation

---

## Accessibility & Responsiveness

**Dark Mode**: Comprehensive implementation with proper contrast ratios (WCAG AAA where possible)

**Responsive Breakpoints**:
- Mobile: < 768px (single column, stacked cards)
- Tablet: 768px - 1024px (2-column grid)
- Desktop: > 1024px (3-column grid, sidebar visible)

**Touch Targets**: Minimum 44px height for all interactive elements on mobile

---

## Key Design Principles

1. **Information Hierarchy**: Critical data (attendance %, deadlines) uses larger type and prominent placement
2. **Scanability**: Use of cards, clear headings, and whitespace for easy content scanning
3. **Consistency**: Repeating patterns for similar content types across all sections
4. **Feedback**: Immediate visual feedback for all user actions (uploads, submissions, navigation)
5. **Progressive Disclosure**: Show essential info first, details on expansion/navigation