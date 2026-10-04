export default function EditProfile(): React.JSX.Element {
  return (
    <form
      className="popup__form"
      name="edit-profile-form"
      noValidate
    >
      <input
        className="popup__input popup__input_type_name"
        id="name-input"
        name="name"
        placeholder="Nombre"
        required
        minLength={2}
        maxLength={40}
        type="text"
      />
      <span className="popup__error" id="name-input-error"></span>
      <input
        className="popup__input popup__input_type_description"
        id="description-input"
        name="about"
        placeholder="Acerca de mí"
        required
        minLength={2}
        maxLength={200}
        type="text"
      />
      <span className="popup__error" id="description-input-error"></span>
      <button className="button popup__button" type="submit">
        Guardar
      </button>
    </form>
  );
}
