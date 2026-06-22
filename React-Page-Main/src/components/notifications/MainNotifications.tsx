import NotificationsController from "./NotificationsController";

function MainNotifications() {
  // Bu kapsayici yalnizca listeyi duzenli bir dikey akista tutar.
  return (
    <div className="w-full max-h-full bg-transparent flex items-start justify-start flex-col gap-4">
      <NotificationsController />
    </div>
  );
}

export default MainNotifications;
