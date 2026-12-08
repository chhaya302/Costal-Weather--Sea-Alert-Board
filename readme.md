# Coastal Weather & Sea-Safety Alert Board

## Project Overview

The Coastal Weather & Sea-Safety Alert Board is a responsive web dashboard designed to display weather alerts and sea-safety information for India's coastal regions.

It helps users view important coastal weather alerts, check severity levels, search for specific coastal regions, and access detailed safety information.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Mock JSON-style data (JavaScript array)

## Features

- **Dynamic Alert Cards:** Displays coastal weather alerts dynamically using JavaScript.
- **Search Functionality:** Search alerts by city, coastal zone, title, severity, or description.
- **Severity Filter:** Filter alerts by Severe, Warning, and Advisory.
- **Reset Filters:** Reset search input and severity selection.
- **Alert Details Modal:** View detailed information about selected alerts.
- **Loading State:** Displays a loading message while alerts are being loaded.
- **Empty State:** Displays a message when no matching alerts are found.
- **Error State:** Displays an error message when something goes wrong.
- **Responsive Design:** Supports desktop, tablet, and mobile screens.

## Project Structure

```text
Coastal-Weather-Dashboard/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## How to Run the Project

1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Open `index.html` in your browser.
4. Explore the dashboard and test the search and filter features.

## Edge Cases Handled

- Displays a message when no matching alerts are found.
- Handles invalid alert data using error handling.
- Resets search input and severity filters.
- Displays loading information before showing alert cards.
- Supports combined search and severity filtering.

## Future Improvements

- Integrate a real-time weather API.
- Add more detailed weather and sea-condition information.
- Improve alert notifications and accessibility.

## Project Status

Completed frontend implementation using HTML, CSS, and JavaScript. Further improvements are planned.

---

**Developed as a Coastal Weather & Sea-Safety Dashboard project.**