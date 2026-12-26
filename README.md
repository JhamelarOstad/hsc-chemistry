# HSC Chemistry

Interactive chapter lessons for HSC Chemistry. Tap the right side to go on and the left side to go back.

| Chapter | Folder |
|---|---|
| 1st Paper, Chapter 1: Safe Use of Laboratory (MCQ only) | [chem1-ch1](chem1-ch1/) |
| 1st Paper, Chapter 2: Qualitative Chemistry | [chem1-ch2](chem1-ch2/) |
| 1st Paper, Chapter 3: Periodic Properties and Chemical Bonding (MCQs to come) | [chem1-ch3](chem1-ch3/) |
| 1st Paper, Chapter 4: Chemical Changes (MCQs to come) | [chem1-ch4](chem1-ch4/) |
| 1st Paper, Chapter 5: Vocational Chemistry | [chem1-ch5](chem1-ch5/) |
| 2nd Paper, Chapter 1: Environmental Chemistry | [chem2-ch1](chem2-ch1/) |
| 2nd Paper, Chapter 2: Organic Chemistry (MCQs to come) | [chem2-ch2](chem2-ch2/) |
| 2nd Paper, Chapter 3: Quantitative Chemistry | [chem2-ch3](chem2-ch3/) |
| 2nd Paper, Chapter 4: Electrochemistry | [chem2-ch4](chem2-ch4/) |
| 2nd Paper, Chapter 5: Economic Chemistry | [chem2-ch5](chem2-ch5/) |

Each lesson has short animated explanations, board MCQs, board CQs with solutions, and a timed exam.

## Run it

There is nothing to install or build. Download the repo and open `index.html` in a browser. The lessons load KaTeX and the Roboto Flex font from the internet.

## Add a chapter

Put the lesson in its own folder, named like `chem1-ch2`, with an `index.html` inside. Then add it to the table above and to the list in `index.html`.

## Notes and sync

`notes/` holds the pen, highlighter, eraser, text boxes, backup file and Google Drive sync. All lessons share it. To add it to a lesson, put these lines before `</body>` in its `index.html`, with the lesson's folder name and the `localStorage` key from its `engine.js`:

```html
<link rel="stylesheet" href="../notes/notes.css?v=1">
<script src="../notes/config.js?v=1"></script><script src="../notes/notes.js?v=1" data-lesson="chem1-ch2" data-store="c1c2v2"></script><script src="../notes/sync.js?v=1"></script>
```

Google sync is off until `notes/config.js` has an OAuth client ID. With `openToAll:false`, only people who open a lesson with `?sync=test` see the Google button.

## Credits

chem1-ch2 is a tribute to our chemistry teachers, Nazrul Sir and Jahid Sir. Their class notes made it possible.

chem1-ch3 is a tribute to our chemistry teacher, Jahid Sir, whose class notes made it possible.

chem2-ch3 is a tribute to our chemistry teacher, Nazrul Sir, whose class notes made it possible.

chem1-ch4 is a tribute to our chemistry teacher, Nazrul Sir, whose class notes made it possible.

chem2-ch4 is a tribute to our chemistry teacher, Jahid Sir, whose class notes made it possible.

chem2-ch2 is a tribute to our chemistry teacher, Jahid Sir, whose class notes made it possible.

chem2-ch1 is a tribute to our chemistry teacher, Jahid Sir, whose class notes made it possible.
