const commentForm = document.getElementById('comment-form');
const commentList = document.getElementById('comment-list');

commentForm.addEventListener('submit', function (event) {
  event.preventDefault(); // Prevent page reload

  // 1. Grab input values
  const nameInput = document.getElementById('username');
  const textInput = document.getElementById('comment-text');

  // 2. Create list item and child elements safely (prevents XSS)
  const li = document.createElement('li');
  
  const author = document.createElement('strong');
  author.textContent = nameInput.value.trim();

  const body = document.createElement('p');
  body.textContent = textInput.value.trim();

  // 3. Append to the DOM
  li.appendChild(author);
  li.appendChild(body);
  commentList.prepend(li); // Adds newest comment to the top

  // 4. Clear the form
  commentForm.reset();
});
