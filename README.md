# Fresh Sort

An interactive auto-return sorting list built for the 7 Solutions frontend assignment.

## Features

- Sort each item into its Fruit or Vegetable column with one click
- Automatically return sorted items to the bottom of the main list after 5 seconds
- Return any sorted item immediately by clicking it again
- Independent timers for every item
- Responsive, accessible interface with reduced-motion support
- Unit tests for both automatic and manual return behavior

## Run locally

```bash
npm install
npm run dev
```

## Verify

```bash
npm run lint
npm test
npm run build
```

## Technical notes

The stateful behavior lives in `useAutoReturnList`, keeping timer management separate from presentation. Active timer IDs are stored in a ref so that scheduling does not cause extra renders, and every timer is cleared when an item is returned manually or the component unmounts.
