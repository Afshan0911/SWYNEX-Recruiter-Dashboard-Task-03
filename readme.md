
# Recruiter Dashboard

## Project Overview

The Recruiter Dashboard is a web-based application developed as part of the SWYNEX Full Stack Development Internship - Task 03.

The dashboard helps recruiters view, search, filter, and review job applications.

## Features

- View total applications.
- View Pending, Open, and Closed application counts.
- Search applications using Application ID.
- Filter applications by status.
- Filter applications by role.
- View individual application details.
- Responsive dashboard design.
- CSV data loading using JavaScript.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- CSV Dataset
- Visual Studio Code
- Live Server Extension

## Project Structure

Recruiter-Dashboard/
│
├── index.html
├── style.css
├── app.js
│
└── data/
    └── practice-data.csv

## Dataset Information

The project uses the provided practice dataset.

Dataset columns:

| Column | Description |
|---|---|
| application_id | Unique application ID |
| role | Applicant role |
| status | Application status |
| submitted_date | Submission date field |
| reviewer_role | Reviewer role |

Total records: 24

Application Status Summary:

- Pending: 10
- Open: 9
- Closed: 5

## How to Run the Project

1. Download or clone the project.
2. Open the project folder in Visual Studio Code.
3. Make sure practice-data.csv is inside the data folder.
4. Install the Live Server extension.
5. Right-click index.html.
6. Select Open with Live Server.
7. The Recruiter Dashboard will open in your browser.

## Validation and Testing

The following test cases are used:

### Test 1: Normal Input

Expected Result:
All 24 application records should load successfully.

### Test 2: Empty Input

Expected Result:
The dashboard should display an empty-state message without crashing.

### Test 3: Invalid Status

Expected Result:
Records with invalid statuses should be rejected.

## Limitations

- The dashboard currently supports read-only application review.
- Application approval and rejection are not implemented.
- Submitted date values are placeholders in the provided dataset.
- No authentication or database integration is included.

## Author

Full Stack Development Intern

## Project

SWYNEX Internship - Task 03
Recruiter Dashboard
