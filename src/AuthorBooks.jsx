import React, { useState } from 'react';
import { useQuery, gql } from '@apollo/client';

const GET_AUTHORS = gql`
  query GetAuthors {
    authors {
      id
      name
    }
  }
`;

const GET_BOOKS_BY_AUTHOR = gql`
  query BooksByAuthor($authorId: ID!) {
    booksByAuthor(authorId: $authorId) {
      id
      title
      publishedYear
    }
  }
`;

function AuthorBooks() {
  const [selectedAuthorId, setSelectedAuthorId] = useState('');
  const {
    loading: authorsLoading,
    error: authorsError,
    data: authorsData,
  } = useQuery(GET_AUTHORS);
  const { loading, error, data } = useQuery(GET_BOOKS_BY_AUTHOR, {
    variables: { authorId: selectedAuthorId },
    skip: !selectedAuthorId,
  });

  const handleAuthorChange = (e) => {
    setSelectedAuthorId(e.target.value);
  };

  return (
    <div className="card">
      <h2 className="card-title">Books by Author</h2>
      {authorsLoading && <p className="loading">Loading Authors...</p>}
      {authorsError && <p className="error">Error: {authorsError.message}</p>}
      {authorsData && (
        <select
          value={selectedAuthorId}
          onChange={handleAuthorChange}
          className="input-select"
        >
          <option value="" disabled>
            Select an author
          </option>
          {authorsData.authors.map((author) => (
            <option key={author.id} value={author.id}>
              {author.name}
            </option>
          ))}
        </select>
      )}
      {loading && <p className="loading">Loading Books...</p>}
      {error && <p className="error">Error: {error.message}</p>}
      {data && data.booksByAuthor.length > 0
        ? data.booksByAuthor.map((book) => (
            <div key={book.id} className="item">
              <h3 className="item-title">{book.title}</h3>
              <p className="item-detail">Published: {book.publishedYear}</p>
            </div>
          ))
        : selectedAuthorId &&
          !loading &&
          !error && <p className="error">No books found for this author</p>}
    </div>
  );
}

export default AuthorBooks;
