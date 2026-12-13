
import toast from "react-hot-toast";

const toastOptions = {
  duration: 3000,
  position: "top-center",

  style: {
    background: "#252525",
    color: "#ededed",
    border: "1px solid #353535",
    borderRadius: "10px",
    padding: "12px 16px",
    fontSize: "14px",
    fontWeight: "500",
    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.25)",
    maxWidth: "calc(100vw - 32px)",
  },
};

export const showSuccess = (message) => {
  toast.success(message, toastOptions);
};

export const showError = (message) => {
  toast.error(message, toastOptions);
};

export const showInfo = (message) => {
  toast(message, toastOptions);
};
