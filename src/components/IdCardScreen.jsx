import BackHeader from "./BackHeader.jsx";
import SwipeCards from "./SwipeCards.jsx";
import QrSheet from "./QrSheet.jsx";
import { ID_CARD } from "../data/content.js";

// IdCardScreen — ID-картанын баракчасы.
// Карта эки беттүү: сүрсө алмашат (SwipeCards) + вытягивающийся QR-код (QrSheet).
export default function IdCardScreen() {
  return (
    <>
      <BackHeader title={ID_CARD.title} />
      <div className="page">
        <div className="page__body page__body--mark">
          <SwipeCards>
            <img className="idcard-img" src="/card1.png" alt="ID-карта, лицевая сторона" draggable={false} />
            <img className="idcard-img" src="/card2.png" alt="ID-карта, оборотная сторона" draggable={false} />
          </SwipeCards>
        </div>

        <QrSheet
          caption={ID_CARD.qrCaption}
          hideCaption="Потяните вниз, чтобы скрыть"
          otp="482 915"
          otpLabel="Код подтверждения"
        />
      </div>
    </>
  );
}
