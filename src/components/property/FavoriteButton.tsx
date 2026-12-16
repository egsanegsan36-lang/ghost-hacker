import { Heart } from "../ui/Icons";
import { useFavorites } from "../../lib/useFavorites";

interface FavoriteButtonProps {
  id: string;
  name: string;
  className?: string;
}

export const FavoriteButton = ({ id, name, className = "" }: FavoriteButtonProps) => {
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(id);

  return (
    <button
      type="button"
      className={`favorite ${active ? "is-active" : ""} ${className}`.trim()}
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from saved` : `Save ${name} to favourites`}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggle(id);
      }}
    >
      <Heart size={17} filled={active} />
    </button>
  );
};
