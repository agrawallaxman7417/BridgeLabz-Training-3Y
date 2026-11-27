ASSIGNMENT 10 – JSON Server, AJAX, Fetch, XMLHttpRequest and Axios

FOLDER CONTENTS
Q1.html, Q1.js, Q1_db.json - Live product search (jQuery AJAX)
Q2.html, Q2.js, Q2_db.json - Employee status dashboard (XMLHttpRequest + PATCH)
Q3.html, Q3.js, Q3_db.json - Task manager (jQuery AJAX + query params + PATCH)
Q4.html, Q4.js, Q4_db.json - Multi-API dashboard (Fetch + Promise.all)
Q5.html, Q5.js, Q5_db.json - College timetable (Fetch)
Q6.html, Q6.js, Q6_db.json - Registration duplicate check (Axios GET + POST)
styles.css                  - Shared styling

REQUIREMENTS
- Install Node.js.
- Install JSON Server globally or use npx:
    npm install -g json-server
  If using a recent JSON Server version, the command below is supported:
    json-server --watch Q1_db.json --port 3001

START SIX JSON SERVERS
Open six separate terminals in this Assignment10 folder. Run one command per terminal:

Terminal 1:
json-server --watch Q1_db.json --port 3001

Terminal 2:
json-server --watch Q2_db.json --port 3002

Terminal 3:
json-server --watch Q3_db.json --port 3003

Terminal 4:
json-server --watch Q4_db.json --port 3004

Terminal 5:
json-server --watch Q5_db.json --port 3005

Terminal 6:
json-server --watch Q6_db.json --port 3006

If your JSON Server version uses the newer CLI syntax, try:
npx json-server Q1_db.json --port 3001
(and replace the filename/port for each question).

RUN THE FRONTEND
- Open Q1.html through Q6.html in your browser, preferably using VS Code Live Server.
- Keep the matching JSON Server terminal running.
- Each page calls only its own question's JSON Server port and matching db.json file.
- jQuery and Axios are loaded from CDNs, so internet access is needed.

IMPORTANT
- Q4 has three resources in Q4_db.json: users, orders, products.
- Q6's duplicate email check is a client-side demo. A production app must enforce
  unique email addresses on the server/database too.
- JSON Server data changes (PATCH/POST) are written to the matching db.json file.
