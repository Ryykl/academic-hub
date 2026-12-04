# Demo Workflow — Test the Three Portals

## A. Administrator setup

1. Sign in with `admin@academichub.local` / `admin123`.
2. Open **User Management** and create a learner and a lecturer account.
3. Open **Course Management** if you need an additional course, or use the seven RPS courses already loaded.
4. Open **Enrollment Management** and enroll the learner in one or more courses.
5. Open **Lecturer Assignments** and assign one or more courses to the lecturer.
6. Open **Semester Management** to edit the local semester label and date range if needed.
7. Log out before testing another role.

## B. Lecturer workflow

1. Sign in with the newly created lecturer account (or `lecturer@academichub.local` / `lecturer123` for the all-course demo account).
2. Open **My Teaching Courses** and select an assigned course.
3. Open **Learning Materials** and create a material. Set status to **Publikasikan** to make it visible to enrolled learners.
4. Open **Assignment Manager** and create an assignment. Set status to **Publikasikan**.
5. Open **Assessment Builder** and create an assessment. Set status to **Publikasikan**.
6. Open **Announcements & calendar** to publish an announcement or create an academic event.
7. After learners submit work, open **Grade Management**, choose the component, and enter a score and feedback.
8. Use **Attendance Management** to record attendance by meeting.

## C. Learner workflow

1. Sign in with the learner account (or `learner@academichub.local` / `learner123`).
2. Open **My Learning** or **Katalog Mata Kuliah**.
3. Open **Materi Pembelajaran** to access published materials.
4. Open **Tugas & Proyek** or **Penilaian** to submit a text response and optional URL.
5. Open **Kalender Akademik** to view published events and RPS exam-week markers.
6. Open **Rekap Nilai** and **Kehadiran** to see released records.
7. Open **Personal Library** to save notes; bookmark a published material from its materials list.
8. Open **Lanjutkan Java Web Lab** to return to the existing interactive Java Web learning environment.

## D. Data and test boundaries

- User accounts, academic records, LMS materials, submissions, grades, attendance, audit events, and AI Tutor conversations are stored in the local SQLite database at `data/academic_hub.sqlite3`.
- The database is created automatically on the first server launch. It is shared by the three portals served by that same Academic Hub instance; role permissions determine which records each account can access.
- Log out before switching demo roles. Sign in again with the account for the role being tested.
- Java Web Lab keeps browser-side state for immediate interaction, while authenticated learner progress is synchronized with the local database.
- Uploaded LMS files are stored under `data/uploads/` and their access is checked by the backend.
- This is a local single-machine preview, not a hosted multi-user production deployment. Do not use real student records or official grades in the demo database.
