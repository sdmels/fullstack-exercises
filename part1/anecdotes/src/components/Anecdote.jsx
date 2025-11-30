const Anecdote = ({ title, anecdote, votes }) => (
  <>
    <h3>{title}</h3>
    {anecdote} <br />
    {` has ${votes} votes`}
    <br />
  </>
);

export default Anecdote;
