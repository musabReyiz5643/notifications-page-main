import { useNotificationsStore } from "../../store/NotificationStore";
import NotificationsMessage from "./NotificationsMessage";

function NotificationsController() {
  const notifications = useNotificationsStore((state) => state.notifications);
  return <NotificationsMessage notificationsArray={notifications} />;
}

export default NotificationsController;
