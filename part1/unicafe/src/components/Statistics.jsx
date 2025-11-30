import StatisticLine from "./StatisticLine";
import NoFeedback from "./NoFeedback";

const Statistics = ({ good, bad, neutral }) => {
  const totalFeedbackCount = good + neutral + bad;

  const renderStatistics = () => {
    if (totalFeedbackCount === 0) {
      return <NoFeedback />;
    }

    return (
      <table>
        <tbody>
          <StatisticLine text="good" value={good} />
          <StatisticLine text="neutral" value={neutral} />
          <StatisticLine text="bad" value={bad} />
          <StatisticLine text="all" value={totalFeedbackCount} />
          <StatisticLine
            text="average"
            value={(good - bad) / totalFeedbackCount}
          />
          <StatisticLine
            text="positive"
            value={(good / totalFeedbackCount) * 100 + " %"}
          />
        </tbody>
      </table>
    );
  };

  return (
    <>
      <h1>statistics</h1>
      {renderStatistics()}
    </>
  );
};

export default Statistics;
