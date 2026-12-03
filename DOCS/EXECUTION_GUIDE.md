# Execution Guide (VS Code & Terminal)

## 1. Running the Main Portal & Static Labs in VS Code
1. Open the `Backend_Dev` folder in **VS Code**.
2. Install recommended extensions from `.vscode/extensions.json` (e.g., **Live Server**).
3. Either:
   - Right-click `index.html` and choose **Open with Live Server**, OR
   - Run the VS Code Task (`Terminal -> Run Task -> Serve Static Portal (Port 8000)`), OR
   - Run in terminal:
     ```bash
     python -m http.server 8000
     ```
4. Open `http://localhost:8000/index.html`.

> Serving over HTTP (`localhost`) is required for ES6 Modules (`Exp07_08`) and inline `README.md` previews.

## 2. Running Node.js / Express Labs
```bash
cd LAB/Exp12-NodeJS-Express-EJS
npm install
npm start
```
Replace the folder path with `backend/`, `LAB/Exp09_11-...`, `LAB/Exp13A-...`, `LAB/Exp15Plus-...`, `LAB/CMS-...`, or `Theory/Unit01...`, `Unit03...`, `Unit04...`.

## 3. Running Python / FastAPI / Django Projects
```bash
cd PBL
python -m venv .venv
.venv\Scripts\activate      # Windows
# source .venv/bin/activate # macOS/Linux
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
For Django (`LAB/Exp15-Django-Todo`):
```bash
cd LAB/Exp15-Django-Todo
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8001
```
