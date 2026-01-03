const TimeframeSelector = ({ timeframes, selected, onSelect }) => {
  return (
    <div className="flex items-center space-x-2 bg-slate-800/30 rounded-full p-1">
      {timeframes.map((tf) => (
        <button
          key={tf.key}
          onClick={() => onSelect(tf.key)}
          className={
            selected === tf.key
              ? 'pill-btn-active'
              : 'pill-btn-inactive'
          }
        >
          {tf.label}
        </button>
      ))}
    </div>
  );
};

export default TimeframeSelector;