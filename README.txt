RAEST VISUAL — final site
Open index.html in a browser (works by double click, no server needed).

index.html          markup, texts, card anchors (.ca elements: --x/--y/--h in design units, data-r = rotation in degrees)
css/main.css        all styles (1rem = 10px of the 1440x800 design stage; mobile: 10px of 375)
js/main.js          reveals, sliders, FAQ, form, quiz, lazy loading of the 3D card
                    + page background (WebGL: block colours, smoke, ink edge between blocks) and the light the cards cast
js/card.bundle.js   built file: three.js + src/card.js (do not edit by hand)
src/card.js         source of the 3D cards. Rebuild after editing:  cd src && npm install && npm run build
src/photo.webp      photo used on the photo card

Not wired yet: form and quiz only log to the console (function sendLead in js/main.js).
Drafts to confirm: contact heading, FAQ answers, process steps 01 and 03-06, reviews and cases are placeholders.
