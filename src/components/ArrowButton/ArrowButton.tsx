import "./ArrowButton.scss";

const ArrowButton = (props: { text: string }) => {
  return (
    <div className="arrow-button">
      <button>
        {props.text}
        <img
          src="https://img.icons8.com/ios-filled/50/000000/long-arrow-right.png"
          alt="arrow"
          className="arrow-icon"
        />
      </button>
    </div>
  );
};

export default ArrowButton;
