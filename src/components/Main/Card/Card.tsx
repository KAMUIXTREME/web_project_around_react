import type { CardData, PopupConfig } from "../../../types/types";
import ImagePopup from "../Popup/ImagePopup/ImagePopup";

type CardProps = {
  card: CardData;
  onOpenPopup: (popup: PopupConfig) => void;
};

export default function Card(props: CardProps): React.JSX.Element {
  const { card, onOpenPopup } = props;
  const { name, link } = card;

  function handleImageClick(): void {
    const imagePopup: PopupConfig = {
      children: <ImagePopup card={card} />,
    };
    onOpenPopup(imagePopup);
  }

  return (
    <li className="card">
      <img
        className="card__image"
        src={link}
        alt={name}
        onClick={handleImageClick}
      />
      <button
        aria-label="Eliminar tarjeta"
        className="card__delete-button"
        type="button"
      />
      <div className="card__description">
        <h2 className="card__title">{name}</h2>
        <button
          aria-label="Botón Me gusta"
          type="button"
          className="card__like-button"
        />
      </div>
    </li>
  );
}
