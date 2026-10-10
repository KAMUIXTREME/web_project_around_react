import { useEffect, useState } from "react";
import Header from "./Header/Header";
import Main from "./Main/Main";
import Footer from "./Footer/Footer";
import { api } from "../utils/api";
import { CurrentUserContext } from "../contexts/CurrentUserContext";
import type {
  AvatarFormData,
  CardData,
  CardFormData,
  PopupConfig,
  UserData,
  UserFormData,
} from "../types/types";

function App(): React.JSX.Element {
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [cards, setCards] = useState<CardData[]>([]);
  const [popup, setPopup] = useState<PopupConfig | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Datos del usuario y tarjetas: se piden una sola vez, al montar App.
  useEffect(() => {
    (async () => {
      try {
        const [userData, initialCards] = await Promise.all([
          api.getUserInfo(),
          api.getInitialCards(),
        ]);
        setCurrentUser(userData);
        setCards(initialCards);
      } catch (error) {
        console.error(error);
      }
    })();
  }, []);

  const handleOpenPopup = (popupConfig: PopupConfig): void => {
    setPopup(popupConfig);
  };

  const handleClosePopup = (): void => {
    setPopup(null);
  };

  const handleCardLike = async (card: CardData): Promise<void> => {
    const isLiked = card.isLiked;

    try {
      const newCard = isLiked
        ? await api.removeLike(card._id)
        : await api.addLike(card._id);
      setCards((state) =>
        state.map((currentCard) =>
          currentCard._id === card._id ? newCard : currentCard
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const handleCardDelete = async (card: CardData): Promise<void> => {
    setIsLoading(true);
    try {
      await api.deleteCard(card._id);
      setCards((state) =>
        state.filter((currentCard) => currentCard._id !== card._id)
      );
      setPopup(null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateUser = async (data: UserFormData): Promise<void> => {
    setIsLoading(true);
    try {
      const newUserData = await api.updateUserInfo(data);
      setCurrentUser(newUserData);
      setPopup(null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateAvatar = async (data: AvatarFormData): Promise<void> => {
    setIsLoading(true);
    try {
      const newUserData = await api.updateAvatar(data);
      setCurrentUser(newUserData);
      setPopup(null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddPlaceSubmit = async (data: CardFormData): Promise<void> => {
    setIsLoading(true);
    try {
      const newCard = await api.addCard(data);
      setCards((state) => [newCard, ...state]);
      setPopup(null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <CurrentUserContext.Provider
      value={{
        currentUser,
        isLoading,
        handleUpdateUser,
        handleUpdateAvatar,
        handleAddPlaceSubmit,
      }}
    >
      <div className="page__content">
        <Header />
        <Main
          cards={cards}
          popup={popup}
          handleOpenPopup={handleOpenPopup}
          handleClosePopup={handleClosePopup}
          onCardLike={handleCardLike}
          onCardDelete={handleCardDelete}
        />
        <Footer />
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
