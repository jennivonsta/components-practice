export default function FavoriteColor({ name, color }) {
    return (
      <div
        style={{
          border: "1px dashed #aaa",
          borderRadius: "8px",
          padding: "10px",
          marginBottom: "8px",
        }}
      >
        <p>
          {name}'s favorite color is <strong>{color}</strong>.
        </p>
      </div>
    );
  }