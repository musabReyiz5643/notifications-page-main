import { motion } from "framer-motion";

type ButtonProps = {
  // Butonun uzerinde gorunen metin.
  text: string;
  // Tiklandiginda calisacak fonksiyon.
  handleFunction: () => void;
};

function Button({ text, handleFunction }: ButtonProps) {
  // Basit bir fade-in animasyonu tanimliyoruz.
  const fadeIn = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <motion.button
        className="bg-transparent text-center text-gray-700 font-medium cursor-pointer"
        whileHover={{ color: "hsl(219, 85%, 26%)" }}
        onClick={handleFunction}
      >
        {text}
      </motion.button>
    </motion.div>
  );
}

export default Button;
