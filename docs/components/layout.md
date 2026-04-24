# Layout

**File:** `src/components/Layout.jsx`

Wraps every page. Contains the sticky navbar and footer.

## Navbar

- Site name links to `/`
- Search button navigates to `/?focus=search`, which `Home.jsx` picks up to auto-focus the search input
- Download button links directly to `/shika-notes.zip` (generated at prebuild)

## Footer

Static text. Update the note count here if the vault grows.

## Adding nav items

Add elements inside the `flex items-center gap-4` div in the navbar.
