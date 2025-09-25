"use client";

export default function FilterError({ error }) {
  return (
    <div id="error">
      <h1>Error!</h1>
      <p>An error occurred while fetching the filter: {error.message} </p>
    </div>
  );
}
