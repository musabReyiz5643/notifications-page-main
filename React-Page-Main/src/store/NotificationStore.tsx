import { create } from "zustand";
import type { Notification } from "../types/notification";
import notifications from "../database/notifications";

// Bu dosya, bildirim listesini ve bu listeyle ilgili aksiyonları tek bir yerde toplar.
// Böylece bileşenler (UI tarafı) sadece "ne yapacağını" ister, "nasıl yapılacağını"
// store üstlenir. Bu ayrım, kodun daha okunabilir ve yönetilebilir olmasını sağlar.

interface NotificationStoreState {
  // Bildirimlerin tamamı burada tutulur.
  notifications: Notification[];
  // Okunmamış bildirim sayısını ayrıca saklıyoruz; UI bunu hızlıca gösterebilir.
  unreadCount: number;
  // Tüm bildirimleri "okundu" olarak işaretleyen aksiyon.
  markAllAsRead: () => void;
}

// Okunmamış sayısını tek bir yerden hesaplamak için küçük bir yardımcı fonksiyon.
// Böylece hem ilk kurulumda hem de güncellemede aynı mantığı tekrar ederiz.
const getUnreadCount = (list: Notification[]) =>
  list.filter((item) => item.read === false).length;

export const useNotificationsStore = create<NotificationStoreState>((set) => ({
  // Başlangıçta statik veri kaynağındaki bildirimleri store'a koyuyoruz.
  notifications,
  // İlk okunmamış sayısını, yukarıdaki yardımcı fonksiyonla hesaplıyoruz.
  unreadCount: getUnreadCount(notifications),

  // "Tümünü okundu yap" butonu burayı çağırır.
  markAllAsRead: () =>
    set((state) => {
      // Önce mevcut bildirimlerin kopyasını alıp her birini okundu yapıyoruz.
      const updatedNotifications = state.notifications.map((item) => ({
        ...item,
        read: true,
      }));

      // Yeni listeye göre okunmamış sayısını tekrar hesaplıyoruz (artık 0 olur).
      return {
        notifications: updatedNotifications,
        unreadCount: getUnreadCount(updatedNotifications),
      };
    }),
}));
