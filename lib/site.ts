export const WHATSAPP_NUMBER = "6281387906930"
export const CONTACT_EMAIL = "rasyidahmad180@gmail.com"

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const consultationUrl = whatsappUrl(
  "Halo Rasyid, saya mau konsultasi soal konten TikTok untuk usaha saya."
)
