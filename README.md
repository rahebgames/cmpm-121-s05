# Code Smells and Refactorings

Code smell: bad variable names, hard to tell which variable does what\
Refactor: renamed all variables to match their functionality

Code smell: excessive comments, were used to identify variables before they were renamed or just restating obvious code\
Refactor: removed useless comments

Code smell: inconsistent practices: some IDs are variables and some aren't\
Refactor: turn all IDs to variables, also changed IDs to be more consistent and reordered declarations to make sense

Code smell: duplicate code, the code to set the color of the backgroudn was repeated 3 times\
Refactor: moved to a function that is called inline, and removed newly irrelevant comments

Code smell: duplicate code, the code to update the page on click is repeated 3 times\
Refactor: moved to a function

Change that I'm not sure is a code smell: changed innerHTML to textContent in updatePage
