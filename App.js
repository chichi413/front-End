import DisplayData from "./components/DisplayData";
import AddBook from "./components/AddBook";
import BookUpdate from "./components/BookUpdate";
import Delete_Book from "./components/Delete_Book";
function App() {
  return (
    <div>
      <h2>Online Library</h2>
      <AddBook />
      <DisplayData />
      <BookUpdate />
      <Delete_Book />
    </div>
  );
}

export default App;
