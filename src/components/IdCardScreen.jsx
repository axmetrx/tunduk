import BackHeader from "./BackHeader.jsx";
import SwipeCards from "./SwipeCards.jsx";
import QrSheet from "./QrSheet.jsx";
import { ID_CARD } from "../data/content.js";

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

        <QrSheet
          caption={ID_CARD.qrCaption}
          hideCaption="Потяните вниз, чтобы скрыть"
          otpLabel="Временный код доступа"
        />
      </div>
    </>
  );
}
