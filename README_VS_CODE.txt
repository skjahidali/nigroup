NI Group Project Forms Fix - VS Code Drop-In Package (v3)
=========================================================

1. Extract this ZIP and overwrite these 3 files in your VS Code project root:
   - form-submissions.js
   - forms-config.js
   - standalone.js

2. Ensure each individual project HTML page (`invicta.html`, `iris.html`, `iqra.html`, `ira.html`, `paradizia.html`, `inaya.html`, `inara.html`) loads the script right before `</body>`:
   <script type="module" src="./form-submissions.js"></script>
   (If the page already loads `<script type="module" src="./standalone.js"></script>`, no HTML edits are needed.)
