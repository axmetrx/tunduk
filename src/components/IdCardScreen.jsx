import BackHeader from "./BackHeader.jsx";
import SwipeCards from "./SwipeCards.jsx";
import { ID_CARD } from "../data/content.js";

// IdCardScreen — ID-картанын баракчасы.
// Карта эки беттүү: сүрсө алмашат (SwipeCards).
export default function IdCardScreen() {
  return (
    <>
    <BackHeader title={ID_CARD.title} />
    <div className="page">

      <div className="page__body page__body--mark">
        <SwipeCards>
          <img className="idcard-img" src="/card1.png" alt="ID-карта, лицевая сторона" draggable={false} />
          <img className="idcard-img img-2" src="/card2.png" alt="ID-карта, оборотная сторона" draggable={false} />
        </SwipeCards>

      </div>

      {/* Астыңкы панель: выступтагы көк тегерек QR + жазуу */}
      <div className="qrsheet">
        <div className="qrsheet__notch">
          <div className="qrcircle" style={{ overflow: "hidden" }}>
            <img
              src="/qr-badge.jpg"
              alt="QR-код"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: "scale(1.42)",
                display: "block",
                pointerEvents: "none",
              }}
            />
          </div>
        </div>
        <p className="qrcap">{ID_CARD.qrCaption}</p>
      </div>
    </div>
    </>
  );
}
