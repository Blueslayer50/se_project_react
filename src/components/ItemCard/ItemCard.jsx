import "./ItemCard.css";
import { useContext } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext";

export default function ItemCard({
  item,
  onCardClick,
  onCardLike,
  isLoggedIn,
}) {
  const currentUser = useContext(CurrentUserContext);
  const isLiked = item.likes?.includes(currentUser._id);

  return (
    <li className="item-card" onClick={() => onCardClick(item)}>
      <span className="item-card__name">{item.name}</span>

      {isLoggedIn && (
        <button
          type="button"
          className={`item-card__like ${isLiked ? "item-card__like_active" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onCardLike({ id: item._id, isLiked });
          }}
          aria-label="Like item"
        >
          <svg viewBox="0 0 24 24" className="item-card__like-icon">
            <path d="M12 21s-7.5-4.6-10-9.1C.5 8.6 2.1 5 5.6 5c2 0 3.5 1.1 4.4 2.6C10.9 6.1 12.4 5 14.4 5 17.9 5 19.5 8.6 22 11.9 19.5 16.4 12 21 12 21z" />
          </svg>
        </button>
      )}

      <img src={item.imageUrl} alt={item.name} className="item-card__image" />
    </li>
  );
}
