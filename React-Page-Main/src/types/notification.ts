// Bildirim turlerini tek bir yerde topluyoruz.
export type NotificationKind =
  | "reaction"
  | "follow"
  | "group-join"
  | "message"
  | "comment"
  | "group-leave";

// Uygulamada kullandigimiz bildirim nesnesinin tipi.
export interface Notification {
  id: number;
  // Bildirimi gonderen kisinin adi.
  name: string;
  // Bildirimin ana metni.
  text: string;
  // Gosterilecek zaman bilgisi (ornegin "1m ago").
  time: string;
  // Okunma durumu.
  read: boolean;
  // Avatar gorselinin yolu.
  avatar: string;
  // Bildirimin turu.
  kind: NotificationKind;
  // Opsiyonel alanlar (her bildirimde bulunmaz).
  postTitle?: string;
  groupName?: string;
  message?: string;
  picture?: string;
}
