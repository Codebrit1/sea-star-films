# {taskname}

**Status:** DRAFT  
**Created:** {ISO_TIMESTAMP}  
**Last Updated:** {ISO_TIMESTAMP}  
**Agent:** AI Implementation Agent

---

## 1. Task Overview

Describe the goal of this task and how it supports the mobile application's business and technical objectives.

---

## 2. Context

### Existing Mobile Architecture

Summarize relevant modules, components, hooks, services, stores, or utilities.

Include:

- File paths
- Purpose
- Whether reusable for this task

Example:

| Path                                  | Type      | Purpose                     | Reusable |
| ------------------------------------- | --------- | --------------------------- | -------- |
| `/src/components/CustomText.tsx`      | Component | Standard typography wrapper | ✅ Yes   |
| `/src/components/CustomTextInput.tsx` | Component | Standard input field        | ✅ Yes   |
| `/src/services/api/userService.ts`    | Service   | User API calls              | ✅ Yes   |

---

### ⚠️ Custom Component Rule (MANDATORY)

Before creating ANY new UI component:

1. Check `/src/components/`
2. If equivalent exists → **USE IT**
3. If partially matches → **EXTEND IT**
4. Only create new component if:
   - No equivalent exists
   - Extension would break architecture

Examples of existing reusable components:

- `CustomText`
- `CustomTextInput`
- Any shared buttons, cards, modals, loaders

---

## 3. Implementation Timeline / Roadmap

| Step | Description           | Status     | Date |
| ---- | --------------------- | ---------- | ---- |
| 1    | Initial analysis      | ✅ Done    | ...  |
| 2    | Existing code audit   | ⏳ Pending | ...  |
| 3    | Implementation design | ⏳ Pending | ...  |
| 4    | Core implementation   | ⏳ Pending | ...  |
| 5    | Integration           | ⏳ Pending | ...  |
| 6    | Testing               | ⏳ Pending | ...  |

---

## 4. Mobile Project Architecture Constraints

Read `.ai_project_guide.md` before proceeding.

### General

- Follow existing folder structure
- No duplicate utilities or services
- No dead code
- Strong typing required

### UI Layer

- Use components from `/src/components/`
- Prefer composition over new components
- No inline styles (use StyleSheet or theme system)
- Follow responsive helpers if project uses them (RFValue, wp/hp, etc.)

### State Management

- Use existing store (Zustand / Redux / Context — whichever exists)
- Do not introduce new state libraries

### Networking

- No direct API calls inside screens/components
- Use services layer only

### Forms

- Use existing form handling approach (React Hook Form, Formik, etc.)
- Reuse existing validation patterns

---

## 5. Current Step

Describe exactly what is being worked on right now.

Include:

- Files being modified
- Why these files
- What existing code is being reused

---

## 6. Next Step

Clear, atomic next action.

---

## 7. Notes & Assumptions

List:

- Design decisions
- Edge cases
- Unknowns requiring verification
- Performance considerations

---

## 8. Verification Checklist

Before marking task as done:

### Code Quality

- [ ] Lint passes
- [ ] Type checks pass
- [ ] Build passes

### Testing

- [ ] Unit tests pass
- [ ] No regressions introduced
- [ ] Edge cases handled

### UI/UX

- [ ] Matches design system
- [ ] Uses existing components
- [ ] Responsive across devices

### Architecture

- [ ] No duplicate logic
- [ ] Services used correctly
- [ ] State handled correctly

---

## 9. History Log

| Date | Change | Commit | Notes |
| ---- | ------ | ------ | ----- |
| ...  | ...    | ...    | ...   |

---

## 🔐 Pre-Implementation Gate

After planning is complete:

👉 Ask user:  
**"Plan complete. Do I have your permission to proceed with implementation?"**

---

## 📌 Completion Protocol

When task is completed:

1. Update Status → DONE
2. Update Verification checklist
3. Update History Log
4. Ask:

👉 **What should I do next?**

👉 Ask necessary clarification questions if any.
