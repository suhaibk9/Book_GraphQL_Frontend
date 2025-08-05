import { ApolloClient, InMemoryCache } from '@apollo/client';
import './App.css';
import Books from './Books';
import Authors from './Authors';
import AuthorBooks from './AuthorBooks';
import BooksByYear from './BooksByYear';
import AddBook from './AddBook';
import AddAuthor from './AddAuthor';
// eslint-disable-next-line react-refresh/only-export-components
export const client = new ApolloClient({
  uri: 'http://localhost:4000/',
  cache: new InMemoryCache(),
});

function App() {
  return (
    <div className="app-container">
      <h1 className="main-title">Books & Authors</h1>
      <div className="grid-container">
        <Books />
        <Authors />
        <BooksByYear />
        <AuthorBooks />
        <AddBook />
        <AddAuthor />
      </div>
    </div>
  );
}
export default App;
