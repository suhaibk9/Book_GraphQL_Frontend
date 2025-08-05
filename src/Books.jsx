import React from 'react';
import { useQuery, gql } from '@apollo/client';

const GET_BOOKS = gql`
  query GetBooks {
    books {
      id
      title
      publishedYear
    }
  }
`;

function Books() {
  const { loading, error, data } = useQuery(GET_BOOKS);

  if (loading) return <p className="loading">Loading Books...</p>;
  if (error) return <p className="error">Error: {error.message}</p>;
  console.log('Books Data', data);
  return (
    <div className="card">
      <h2 className="card-title">Books</h2>
      {data.books.map((book) => (
        <div key={book.id} className="item">
          <h3 className="item-title">{book.title}</h3>
          <p className="item-detail">Published: {book.publishedYear}</p>
        </div>
      ))}
    </div>
  );
}

export default Books;
