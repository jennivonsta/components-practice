export default function Button({ text, onClick }) {
    return (
      <button
        onClick={onClick}
        style={{
          padding: "8px 16px",
          margin: "6px",
          borderRadius: "6px",
          border: "none",
          backgroundColor: "#1976d2",
          color: "white",
          cursor: "pointer",
        }}
      >
        {text}
      </button>
    );
}
  



//Notes:
//text → what shows inside the button

//onClick → function to run when clicked