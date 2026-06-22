import { AnimatePresence, motion } from "framer-motion";
import type { Notification } from "../../types/notification";

type NotificationsMessageProps = {
  // Disaridan gelen bildirim listesi.
  notificationsArray: Notification[];
};

const NotificationsMessage = ({
  notificationsArray,
}: NotificationsMessageProps) => {
  // Map islemini burada yapiyoruz; controller sadece listeyi gonderiyor.
  return (
    <>
      {notificationsArray.map((item) => {
        // Okunmamis mi? (read false ise okunmamis kabul ediyoruz)
        const isUnread = !item.read;

        // Mesaj kutusu varsa mobilde padding'i azaltmak icin ayarliyoruz.
        const cardPaddingClass = item.message ? "p-0 md:p-3" : "p-3";

        // Her item tek bir bildirim kartidir.
        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: -40 }}
            animate={{
              opacity: 1,
              y: 0,
              // Okunmamis ise acik mavi arkaplan, okunmus ise beyaz.
              backgroundColor: isUnread ? "#eff6ff" : "#ffffff",
            }}
            transition={{
              duration: 0.5,
              // ID uzerinden ufak bir gecikme verip kartlari sirayla gosteriyoruz.
              delay: item.id / 2 + 0.5,
            }}
            className={`w-full ${cardPaddingClass} rounded-xl flex items-start gap-5`}
          >
            {/* Avatar ve metinleri ayni kart icinde gosteriyoruz. */}
            <img src={item.avatar} alt={`${item.name} avatar`} width={40} />

            <div className="w-full h-full grid grid-rows-1">
              <div className="text-start">
                <p className="text-sm md:text-base">
                  <motion.span
                    className="font-bold text-navy-950 cursor-pointer"
                    whileHover={{ color: "hsl(219, 85%, 26%)" }}
                    transition={{ duration: 0.1 }}
                  >
                    {item.name}
                  </motion.span>
                  <span className="font-normal ml-2 text-gray-500">
                    {item.text}
                  </span>

                  {/* Post basligi varsa gosteriyoruz. */}
                  {item.postTitle && (
                    <motion.span
                      className="font-bold text-gray-600 ml-2 cursor-pointer"
                      whileHover={{ color: "hsl(219, 85%, 26%)" }}
                      transition={{ duration: 0.1 }}
                    >
                      {item.postTitle}
                    </motion.span>
                  )}

                  {/* Grup adi varsa gosteriyoruz. */}
                  {item.groupName && (
                    <motion.span
                      className="font-bold text-gray-600 ml-2 cursor-pointer"
                      whileHover={{ color: "hsl(219, 85%, 26%)" }}
                      transition={{ duration: 0.1 }}
                    >
                      {item.groupName}
                    </motion.span>
                  )}

                  {/* Okunmamis ise kirmizi nokta gosteriyoruz. */}
                  <AnimatePresence>
                    {isUnread && (
                      <motion.span
                        className="inline-block w-3 h-3 bg-red-500 rounded-full ml-2"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{
                          duration: 0.5,
                          delay: item.id / 2 + 1,
                        }}
                      ></motion.span>
                    )}
                  </AnimatePresence>
                </p>
              </div>

              <div className="text-gray-400 h-fit text-sm md:text-base mt-2 md:mt-0">
                {item.time}
              </div>

              {/* Ozel mesaj varsa ayri kutu olarak gosteriyoruz. */}
              {item.message && (
                <motion.div
                  className="mt-3 p-4 border border-gray-200 rounded-md text-gray-600 cursor-pointer"
                  whileHover={{ backgroundColor: "#e5effa" }}
                  transition={{ duration: 0.1 }}
                >
                  {item.message}
                </motion.div>
              )}
            </div>

            {item.picture && (
              <motion.img
                src={item.picture}
                alt={`${item.name} picture`}
                whileHover={{ boxShadow: "2px 0px 10px black" }}
                transition={{ duration: 0.1 }}
                className="md:w-12 w-10 h-10 md:h-12 rounded-md cursor-pointer"
              />
            )}
          </motion.div>
        );
      })}
    </>
  );
};

export default NotificationsMessage;
