# Portfolio Component Documentation

## Project Overview

This project demonstrates a **dynamic React-based portfolio** where data is fetched directly from a **Google Sheet** and rendered dynamically in the UI.

**Goals:**

* Fetch portfolio details dynamically using **Google Sheets API**.
* Convert the Google Sheet data into a **structured JSON** format.
* Display JSON data in a React component.
* Include **loader while fetching data**.
* Enable future **dynamic updates** by just editing Google Sheets (e.g., skills, projects, contact info).
* Build **contact form dynamically** via Google Sheets metadata.

---

## Component Structure

### 1. `GetDataFromSheet` Component

* Main React component responsible for fetching and rendering the portfolio data.
* Uses `useEffect` to fetch data from Google Sheets once when the component mounts.
* Stores JSON in state using `useState`.
* Displays a loader until data is fetched.

### 2. Data Flow

* **Google Sheets:**

  * Contains all portfolio data in tabular format.
  * Column headers used as JSON keys.
  * Nested data (like `experience__company`, `education__institute`) is converted into arrays of objects.
  * Multi-value fields (skills, hobbies) stored as comma-separated strings.

* **React Component:**

  * Fetches data using Google Sheets API.
  * Converts data to structured JSON.
  * Handles nested sections (education, experience, projects, social links) dynamically.
  * Converts simple string lists (skills, hobbies) into arrays.
  * Handles empty or missing data gracefully.

### 3. JSON Structure

* `name`: Full name
* `frontimagepath`: Profile image path
* `oneline`: Short tagline
* `cvlink`: Resume link
* `bgimagepath`: Background image path
* `about_oneliner`: Short description
* `email`, `phone`, `address`, `bday`, `degree`, `designation`, `freelance`, `description`
* `education`: Array of objects with `degree`, `institute`, `year`, `details`
* `experience`: Array of objects with `company`, `position`, `duration`, `details`
* `Tech_stacks`: Array of objects with `name` and `proficiency`
* `projects`: Array of objects with `title`, `description`, `demoLink`, `githubLink`
* `sociallinks`: Array of objects with `name` and `link`
* `skills`: Array of strings
* `hobbies`: Array of strings

### 4. Loader

* Displays a centered loader while data is being fetched.
* Prevents rendering errors by ensuring UI waits until JSON is ready.

### 5. Dynamic Contact Form

* Can be generated using Google Sheets data.
* Form fields, labels, and placeholders can be managed from the sheet.
* Makes the contact form dynamic and easily updatable without code changes.

### 6. Features & Advantages

* **Dynamic Updates:** Edit Google Sheets, data updates automatically.
* **Structured JSON:** Organized and consistent structure.
* **Multi-row Handling:** Handles nested arrays and multi-value fields.
* **Reusability:** Can be used in any React project.
* **Scalable:** Easily expandable to include more sections or fields.

### 7. How Data is Passed

* Fetches all sheet rows and converts to objects.
* Base row holds general info.
* Nested arrays are created by grouping rows with common prefixes (`education__`, `experience__`, etc.).
* Multi-value cells are split into arrays (`skills`, `hobbies`).
* Final JSON passed to child components or rendered directly.

---

## Usage

* Clone the repo and install dependencies.
* Set up Google Sheet with correct format.
* Replace spreadsheet ID and API key in the component.
* Use `<GetDataFromSheet />` in your React app to render portfolio data dynamically.

---

## Notes

* Ensure the Google Sheet is **publicly readable** for API access.
* JSON structure should match column headers for proper mapping.
* Loader prevents errors by waiting until data is fetched.
* This setup allows **non-developers** to update portfolio content via Google Sheets without touching code.
