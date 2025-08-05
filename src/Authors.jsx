import React from 'react';
import { useQuery, gql } from '@apollo/client';

const GET_AUTHORS = gql`
  query GetAuthors {
    authors {
      id
      name
    }
  }
`;

function Authors() {
  const { loading, error, data } = useQuery(GET_AUTHORS);

  if (loading) return <p className="loading">Loading Authors...</p>;
  if (error) return <p className="error">Error: {error.message}</p>;
  console.log('Author Data', data);
  return (
    <div className="card">
      <h2 className="card-title">Authors</h2>
      {data.authors.map((author) => (
        <div key={author.id} className="item">
          <p className="item-title">{author.name}</p>
        </div>
      ))}
    </div>
  );
}

export default Authors;
