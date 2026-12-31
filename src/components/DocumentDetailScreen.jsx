import { useState } from "react";
import { useParams } from "react-router-dom";
import BackHeader from "./BackHeader.jsx";
import QrSheet from "./QrSheet.jsx";
import Icon from "./Icon.jsx";
import { ALL_DOCUMENTS, USER_PROFILE } from "../data/content.js";
import { haptic } from "../utils/haptics.js";

const DOC_DETAILS = {
  "driver-license": [
    { label: "Владелец", value: USER_PROFILE.fullName },
    { label: "ПИН", value: USER_PROFILE.pin },
    { label: "Категории", value: "B, B1" },
    { label: "Статус", value: "Данные не найдены в ГРС" },
  ],
  passport: [
    { label: "Владелец", value: USER_PROFILE.fullName },
    { label: "ПИН", value: USER_PROFILE.pin },
    { label: "Тип документа", value: "Общегражданский паспорт КР" },
    { label: "Статус", value: "Действителен" },
  ],
  residence: [
    { label: "Владелец", value: USER_PROFILE.fullName },
    { label: "ПИН", value: USER_PROFILE.pin },
    { label: "Адрес регистрации", value: "Чуйская обл., Сокулукский р-н, с. Ак-Джол, ул. Проектируемая, д. 248" },
    { label: "Орган выдачи", value: "АИС «АСБ» ГРС КР" },
  ],
  foms: [
    { label: "Застрахованный", value: USER_PROFILE.fullName },
    { label: "ПИН", value: USER_PROFILE.pin },
    { label: "Программа", value: "Базовое ОМС (ФОМС КР)" },
    { label: "Статус", value: "Застрахован" },
  ],
};

export default function DocumentDetailScreen() {
  const { id } = useParams();
  const [shared, setShared] = useState(false);

  const doc = ALL_DOCUMENTS.find((d) => d.id === id) || ALL_DOCUMENTS[0];
  const fields = DOC_DETAILS[doc.id] || [
    { label: "Владелец", value: USER_PROFILE.fullName },
    { label: "ПИН", value: USER_PROFILE.pin },
    { label: "Статус", value: doc.status },
  ];

  const handleShare = async () => {
    haptic(10);
    const shareData = {
      title: doc.title,
      text: `${doc.title} — ${USER_PROFILE.fullName} (ПИН: ${USER_PROFILE.pin})`,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Пользователь отменил share
      }
    }
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  return (
    <>
      <BackHeader title={doc.title} />
      <div className="page">
        <div className="page__body">
          <div className="doc-detail-card">
            <div className="doc-detail-card__head">
              <span className="list-item__ico">
                <Icon name={doc.icon} />
              </span>
              <span className="badge-ok">{doc.status}</span>
            </div>

            <div className="doc-detail-card__fields">
              {fields.map((f) => (
                <div key={f.label} className="doc-detail-field">
                  <span className="doc-detail-field__label">{f.label}</span>
                  <span className="doc-detail-field__value">{f.value}</span>
                </div>
              ))}
            </div>

            <button type="button" className="doc-share-btn" onClick={handleShare}>
              <Icon name={shared ? "check" : "copy"} className="ico--sm" />
              {shared ? "Ссылка скопирована" : "Поделиться документом"}
            </button>
          </div>
        </div>

        <QrSheet
          caption="Потяните для просмотра QR кода"
          hideCaption="Потяните вниз, чтобы скрыть"
          otpLabel="Временный код доступа"
        />
      </div>
    </>
  );
}
