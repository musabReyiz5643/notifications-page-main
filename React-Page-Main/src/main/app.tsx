import MainNotifications from "../components/notifications/MainNotifications";
import Button from "../components/ui/Button";
import Footer from "../components/ui/Footer";
import Title from "../components/ui/Title";
import { useNotificationsStore } from "../store/NotificationStore";

const App = () => {
  const unreadCount = useNotificationsStore((state) => state.unreadCount);
  const markAllAsRead = useNotificationsStore((state) => state.markAllAsRead);
  return (
    <div className="w-full min-h-screen flex items-start md:items-center justify-start md:justify-center bg-navy-50 flex-col">
      <div className="w-full max-w-225 flex flex-col gap-10 md:gap-7 min-h-screen md:min-h-auto bg-white p-5 md:p-10 pb-0 rounded-2xl shadow-xl">
        <div className="w-full flex items-center justify-between">
          <Title text="Notifications" unread={unreadCount} />
          <Button text="Mark all as read" handleFunction={markAllAsRead} />
        </div>

        <MainNotifications />
      </div>
		<Footer />
    </div>
  );
};

export default App;
