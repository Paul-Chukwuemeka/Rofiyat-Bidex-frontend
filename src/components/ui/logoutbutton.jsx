"use client";
import axios from "axios";

const Logoutbutton = () => {
  return (
    <button
      className="cursor-pointer hover:bg-red-500 w-10 h-10 rounded-full active:scale-95 duration-300 hover:text-white text-center border flex items-center justify-center "
      onClick={async () => {
        try {
          const res = await axios.post("/api/logout", "");
          console.log(res);
          window.location.reload();
        } catch (error) {
          console.log(error);
        }
      }}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m16 17 5-5-5-5" />
        <path d="M21 12H9" />
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      </svg>
    </button>
  );
};

export default Logoutbutton;
