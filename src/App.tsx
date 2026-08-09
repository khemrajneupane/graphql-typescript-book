import AddBook from "./components/AddBook";
import BookList from "./components/BookList";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">MY LIBRARY</p>
          <h1>Book Collection</h1>
          <p className="subtitle">
            Keep track of the books you want to read and the ones you've already
            finished.
          </p>
        </div>
      </header>

      <main className="container">
        <AddBook />
        <BookList />
      </main>
    </div>
  );
}

export default App;
