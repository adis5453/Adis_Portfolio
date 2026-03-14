# Roadmap

## Active Milestone: Portfolio Enhancement

### Phase 1: Remove Lovable Branding
**Status**: ✅ Completed
**Objective**: Remove Lovable watermarks, SVG icons, and web logos.
**Depends on**: None

---

### Phase 2: Install Dependencies
**Status**: ⬜ Not Started
**Objective**: Install `vecteur`, `color-bits`, `@radix-ui/react-icons` for new components.
**Depends on**: Phase 1

**Tasks**:
<task type="auto">
  <name>Install npm packages</name>
  <files>package.json</files>
  <action>Run npm install vecteur color-bits @radix-ui/react-icons</action>
  <verify>npm ls vecteur color-bits @radix-ui/react-icons shows installed</verify>
  <done>All three packages appear in package.json dependencies</done>
</task>

---

### Phase 3: Magnetic Cursor
**Status**: ⬜ Not Started
**Objective**: Add magnetic cursor component wrapping the entire app, replacing CursorGlow.
**Depends on**: Phase 2

**Tasks**:
<task type="auto">
  <name>Create magnetic-cursor.tsx</name>
  <files>src/components/ui/magnetic-cursor.tsx</files>
  <action>Copy magnetic cursor component. Requires gsap and vecteur.</action>
  <verify>File exists with no TS errors</verify>
  <done>Component exports MagneticCursor</done>
</task>

<task type="auto">
  <name>Integrate into App.tsx</name>
  <files>src/App.tsx</files>
  <action>Wrap AppContent with MagneticCursor. Remove CursorGlow from Index.tsx.</action>
  <verify>npm run build succeeds</verify>
  <done>Magnetic cursor wraps app, CursorGlow removed</done>
</task>

---

### Phase 4: Flickering Footer
**Status**: ⬜ Not Started
**Objective**: Replace existing animated-footer with flickering-footer customized for portfolio.
**Depends on**: Phase 2

**Tasks**:
<task type="auto">
  <name>Create flickering-footer.tsx</name>
  <files>src/components/ui/flickering-footer.tsx</files>
  <action>
    Adapt from source: remove next/link (use a tags), remove "use client",
    change motion import to framer-motion, strip SOC2/HIPAA/GDPR badges,
    customize with Aditya Singh details and links.
  </action>
  <verify>File exists with no TS errors</verify>
  <done>FlickeringFooter component exports correctly</done>
</task>

<task type="auto">
  <name>Replace footer in Index.tsx</name>
  <files>src/pages/Index.tsx</files>
  <action>Swap animated-footer import for flickering-footer Component.</action>
  <verify>npm run build succeeds</verify>
  <done>New footer renders at bottom of page</done>
</task>

---

### Phase 5: Blog Cards
**Status**: ⬜ Not Started
**Objective**: Add blog-cards component with TypeScript props.
**Depends on**: Phase 2

**Tasks**:
<task type="auto">
  <name>Create blog-cards.tsx</name>
  <files>src/components/ui/blog-cards.tsx</files>
  <action>Copy blog cards component with TS interface for props.</action>
  <verify>File exists with no TS errors</verify>
  <done>BlogCard component exports default</done>
</task>

---

### Phase 6: Preloader Fix
**Status**: ⬜ Not Started
**Objective**: Prevent main content from being visible during preloader.
**Depends on**: Phase 3, Phase 4

**Tasks**:
<task type="auto">
  <name>Fix preloader visibility</name>
  <files>src/App.tsx</files>
  <action>
    Use visibility:hidden + pointer-events:none during loading instead of
    just opacity:0, so content doesn't flash behind the preloader.
  </action>
  <verify>Dev server: preloader shows cleanly, no content visible behind it</verify>
  <done>Main content fully hidden until preloader completes</done>
</task>

---

### Phase 7: Verification
**Status**: ⬜ Not Started
**Objective**: Full build and visual verification.
**Depends on**: Phase 3, 4, 5, 6

**Verification**:
- `npm run build` passes with no errors
- Dev server: magnetic cursor, flickering footer, preloader all work

---

### Phase 8: Integrate Modern UI Components
**Status**: ✅ Complete
**Objective**: Add Modem Animated Footer, Cosmic 404, Integration Showcase (Skills), and Scroll Hero Section. Includes adapting user details into the UI.
**Depends on**: Phase 7

**Tasks**:
- [x] Install Cobe and configure 3D Canvas
- [x] Integrate components in both Vite and Next.js targets
- [x] Verify routing, framer-motion, and Resume linking

**Verification**:
- [x] Vite run build successful
- [x] Next run build successful


---

### Phase 9: Add Advanced UI Components and Refine Showcase
**Status**: ⬜ Not Started
**Objective**: Integrate CubeLoader, TextScramble, ScannerCardStream, and HeroModern into the Next.js version. Revamp IntegrationShowcase to use brand colored icons and illustration to match the target design.
**Depends on**: Phase 8

**Tasks**:
- [ ] TBD

**Verification**:
- TBD

