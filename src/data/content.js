// ============================================================
//  Мазмун (контент). Бардык тексттер жана тизмелер ушул жерде.
//  Экранды өзгөртүү үчүн компоненттерди эмес, ушул файлды оңдо.
// ============================================================

export const USER_NAME = "Толонов А.";

// Жогорку жарнама карточкалары.
// img — public/icons ичиндеги сүрөт. Сүрөт болсо, текст көрүнбөйт.
export const PROMOS = [
  { title: "Карточка 1", img: "/icons/tab-1.png" },
  { title: "Карточка 2", img: "/icons/tab-2.png" },
  { title: "Карточка 3", img: "/icons/tab-3.png" },
  { title: "Карточка 4", img: "/icons/tab-4.png" },
];

// "Жашоо кырдаалдары" плиткалары.
// img — public/icons ичиндеги сүрөт. Сүрөт жок болсо, icon (спрайттан) көрүнөт.
export const SERVICES = [
  { img: "/icons/bottom-icon-1.png", icon: "pin", name: "Смена адреса регистрации", meta: "4 услуги" },
  { img: "/icons/bottom-icon-2.png", icon: "grid", name: "Услуги ЦОН", meta: "14 услуг" },
  { img: "/icons/bottom-icon-3.png", icon: "house", name: "Покупка жилья", meta: "6 услуг" },
  { img: "/icons/bottom-icon-4.png", icon: "car", name: "Покупка автомобиля", meta: "8 услуг" },
];

// Астыңкы меню
export const TABS = [
  { id: "home", icon: "house", label: "Главная" },
  { id: "docs", icon: "doc", label: "Документы" },
  { id: "services", icon: "grid", label: "Услуги" },
  { id: "profile", icon: "profile", label: "Профиль" },
];

// ID-картанын сүрөтү (public/icons ичинде жатат)
export const ID_CARD_IMAGE = "/icons/image.png";

// ID-картанын өзүнчө баракчасынын маалыматы.
// Эки бети бар: front (фото менен) жана back (дарек менен).
// Баарын ушул жерден өзгөртсө болот.
export const ID_CARD = {
  title: "Идентификационная карта",
  republic: ["КЫРГЫЗ РЕСПУБЛИКАСЫ", "КЫРГЫЗСКАЯ РЕСПУБЛИКА", "THE KYRGYZ REPUBLIC"],
  cardType: ["ИДЕНТИФИКАЦИЯЛЫК КАРТА", "ИДЕНТИФИКАЦИОННАЯ КАРТА", "IDENTITY CARD"],
  qrCaption: "Потяните для просмотра QR кода",

  // 1-бет: сүрөт + аты-жөнү
  front: {
    index: "1",
    photo: "/icons/card1.png", // сүрөт болсо, бул жерге жол жаз, мис. ""
    fields: [
      { label: "Аты / Имя / Name", value: "МИРБЕК / MIRBEK" },
      { label: "Фамилиясы / Фамилия / Surname", value: "АТАНБЕКОВ / ATANBEKOV" },
      { label: "Атасынын аты / Отчество / Patronymic", value: "ЗАМИРБЕКОВИЧ" },
      { label: "Жынысы / Пол / Sex", value: "Э / M" },
      { label: "Жарандыгы / Гражданство / Citizenship", value: "Кыргыз Республикасы" },
      { label: "Улуту / Национальность / Nationality", value: "КЫРГЫЗ" },
      { label: "Туулган күнү / Дата рождения / Date of birth", value: "26.10.2008" },
    ],
  },

  // 2-бет: мекеме, номерлер, дарек
  back: {
    index: "2",
    photo: "/icons/card2.png",
    fields: [
      { label: "Берген мекеме / Орган выдачи / Authority", value: "СӨМ 211011" },
      { label: "Берилген күнү / Дата выдачи / Date of issue", value: "29.04.2025" },
      { label: "Жеке номуру / Персональный номер / Personal number", value: "22610200850551" },
      { label: "Документтин № / № Документа / Document №", value: "ID4449699" },
      { label: "Колдонуу мөөнөтү / Срок действия / Date of expiry", value: "29.04.2035" },
      {
        label: "Катталган жери / Адрес прописки / Address",
        value:
          "Кыргызская Республика, Чуйская обл., Сокулукский р-н, Манасский а/а, с. Ак-Джол, улица Проектируемая, дом 248",
      },
    ],
  },
};
