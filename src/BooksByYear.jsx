import React, { useState } from 'react';
import { useQuery, gql } from '@apollo/client';

const GET_BOOKS_BY_YEAR = gql`
  query BooksByPublishedYear($year: Int!) {
    booksByPublishedYear(year: $year) {
      id
      title
      publishedYear
      author {
        name
      }
    }
  }
`;

function BooksByYear() {
  const [year, setYear] = useState('');
  const { loading, error, data } = useQuery(GET_BOOKS_BY_YEAR, {
    variables: { year: parseInt(year) },
    skip: !year || isNaN(parseInt(year)),
  });

  const handleYearChange = (e) => {
    setYear(e.target.value);
  };

  return (
    <div className="card">
      <h2 className="card-title">Books by Published Year</h2>
      <input
        type="number"
        value={year}
        onChange={handleYearChange}
        placeholder="Enter publication year (e.g., 1925)"
        className="input-year"
      />
      {loading && <p className="loading">Loading Books...</p>}
      {error && <p className="error">Error: {error.message}</p>}
      {data && data.booksByPublishedYear.length > 0
        ? data.booksByPublishedYear.map((book) => (
            <div key={book.id} className="item">
              <h3 className="item-title">{book.title}</h3>
              <p className="item-detail">Published: {book.publishedYear}</p>
              <p className="item-detail">Author: {book.author.name}</p>
            </div>
          ))
        : year &&
          !loading &&
          !error && <p className="error">No books found for {year}</p>}
    </div>
  );
}

export default BooksByYear;
/**
 On React Frontend -

 const GET_BOOKS_BY_YEAR = gql`
  query BooksByPublishedYear($year: Int!) {
    booksByPublishedYear(year: $year) {
      id
      title
      publishedYear
      author {
        name
      }
    }
  }
  const [year, setYear] = useState('');
  const { loading, error, data } = useQuery(GET_BOOKS_BY_YEAR, {
    variables: { year: parseInt(year) },
    skip: !year || isNaN(parseInt(year)),
  });
Here skip is used to avoid running the query if the year is not set or is not a valid number.


 */