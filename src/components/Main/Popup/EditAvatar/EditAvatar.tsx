export default function EditAvatar(): React.JSX.Element {
  return (
    <form
      className="popup__form"
      name="edit-avatar-form"
      noValidate
    >
      <input
        className="popup__input popup__input_type_avatar"
        id="avatar-input"
        name="avatar"
        placeholder="Enlace a la imagen"
        required
        type="url"
      />
      <span className="popup__error" id="avatar-input-error"></span>
      <button className="button popup__button" type="submit">
        Guardar
      </button>
    </form>
  );
}
