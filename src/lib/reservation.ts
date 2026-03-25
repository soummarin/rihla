const WHATSAPP_NUMBER = "213555123456";

export const openReservation = (subject: string) => {
  const message = encodeURIComponent(
    `Bonjour, je souhaite réserver : ${subject}. Pouvez-vous me donner plus d'informations ?`
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
};
