export default function PersonCard({ name, age, occupation }) {
    return (
      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "12px",
          marginBottom: "12px",
          textAlign: "left",
        }}
      >
        <h2>{name}</h2>
        <p>Age: {age}</p>
        <p>Occupation: {occupation}</p>
      </div>
    );
  }