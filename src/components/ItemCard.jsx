function ItemCard({ item, onDelete, onClaim }) {

  // 🔥 GET USER
  const user = JSON.parse(localStorage.getItem("user"));

  // 🔥 CHECK ADMIN
  const isAdmin = user?.role === "ADMIN";

  return (
    <div className="card">
      {/* 🔹 Title */}
      <h3 className="card-title">{item.itemName}</h3>

      {/* 🔹 Details */}
      <div className="card-info">
        <p><span>📄 Description:</span> {item.description}</p>
        <p><span>📍 Location:</span> {item.location}</p>
        <p><span>📂 Type:</span> {item.type}</p>
        <p><span>📞 Contact:</span> {item.contact}</p>
      </div>

      {/* 🔹 Status */}
      <p className="claimed">
        👤 Claimed By:
        <b> {item.claimedBy || "Not claimed"}</b>
      </p>

      {/* 🔐 SHOW BUTTONS ONLY FOR ADMIN */}
      {isAdmin && (
        <div className="card-buttons">

          {onClaim && (
            <button
              className="btn-claim"
              onClick={() => onClaim(item.id, user.role)}  // 🔥 FIXED
            >
              Claim
            </button>
          )}

          {onDelete && (
            <button
              className="btn-delete"
              onClick={() => onDelete(item.id, user.role)} // 🔥 FIXED
            >
              Delete
            </button>
          )}

        </div>
      )}
    </div>
  );
}

export default ItemCard;