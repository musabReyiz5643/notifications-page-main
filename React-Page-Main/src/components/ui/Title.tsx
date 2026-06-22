import { motion } from "framer-motion";

type TitleProps = {
  text: string;
  unread: number;
};

function Title({ text, unread }: TitleProps) {
  // Baslik ve sayac icin ufak bir giris animasyonu.
  const fadeIn = {
    hidden: { opacity: 0, y: -40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.5 }}
      className="flex items-center justify-center gap-2 md:gap-5"
    >
      <h1 className="text-navy-950 text-xl md:text-2xl font-bold">{text}</h1>
      <div className="w-10 rounded-lg flex text-base font-bold py-1 items-center justify-center bg-blue-900 text-white">
        {unread}
      </div>
    </motion.div>
  );
}

export default Title;
