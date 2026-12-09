const API_BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function fetchJson(path) {
  const response = await fetch(`${API_BASE_URL}${path}`);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

fetchJson("/books")
  .then((books) => console.log("Books (then):", books))
  .catch((error) => console.error("Could not fetch books:", error.message));

async function fetchAllBooks() {
  try {
    const books = await fetchJson("/books");
    console.log("Books (async/await):", books);
  } catch (error) {
    console.error("Could not fetch books:", error.message);
  }
}

async function fetchBook(id) {
  try {
    const book = await fetchJson(`/books/${id}`);
    console.log(`Book: ${book.title} (${book.year})`);
  } catch (error) {
    console.error(`Could not fetch book ${id}:`, error.message);
  }
}

async function fetchAuthorsAndMembers() {
  try {
    const [authors, members] = await Promise.all([
      fetchJson("/authors"),
      fetchJson("/members"),
    ]);
    console.log("Authors:", authors);
    console.log("Members:", members);
  } catch (error) {
    console.error("Could not fetch authors and members:", error.message);
  }
}

fetchAllBooks();
fetchBook(1);
fetchBook(999);
fetchAuthorsAndMembers();
