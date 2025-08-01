export const data = {
  bride: {
    L: {
      id: 1,
      name: "Ghufron",
      child: "Anak Pertama",
      father: "Bambang Widaryanto",
      mother: "Ngatmi",
      image: "./src/assets/images/cowo.png",
    },
    P: {
      id: 2,
      name: "Linda",
      child: "Anak Kedua",
      father: "Sukardi",
      mother: "Naning Sri Lestari",
      image: "./src/assets/images/cewe.png",
    },

    couple: "./src/assets/images/couple.png",
  },

  time: {
    marriage: {
      year: "2025",
      month: "Agustus",
      date: "16",
      day: "Sabtu",
      hours: {
        start: "09.00",
        finish: "Selesai",
      },
    },
    reception: {
      year: "2025",
      month: "Agustus",
      date: "16",
      day: "Sabtu",
      hours: {
        start: "12.30",
        finish: "Selesai",
      },
    },
    address: "Tengklik Rt 01/07 Tengklik, Tawangmangu, Karanganyar",
  },

  link: {
    calendar: "https://calendar.google.com/calendar/u/0/r",
    map: "https://www.google.com/maps?q=-7.6545899,111.121004&z=17&hl=id",
  },

  galeri: [
    {
      id: 1,
      image: "./src/assets/images/1.png",
    },
    {
      id: 2,
      image: "./src/assets/images/2.png",
    },
    {
      id: 3,
      image: "./src/assets/images/3.png",
    },
    {
      id: 4,
      image: "./src/assets/images/4.png",
    },
    {
      id: 5,
      image: "./src/assets/images/5.png",
    },
  ],

  bank: [
    {
      id: 1,
      name: "Ghufron Ahmad Royyan",
      icon: "./src/assets/images/mandiri.svg",
      rekening: "1370022818674",
    },
    // {
    //   id: 2,
    //   name: "Ipsum Lorem",
    //   icon: "./src/assets/images/bri.png",
    //   rekening: "12345678",
    // },
  ],

  audio: "./src/assets/audio/wedding.mp3",

  api: "https://script.google.com/macros/s/AKfycbyydz6N4p2VWUG8zsXeURv6ap9RP8a4eC3x6N3x6qTDjMVr1cIBz9S0NsHw2rWvBOSXGg/exec",

  navbar: [
    {
      id: 1,
      teks: "Home",
      icon: "bx bxs-home-heart",
      path: "#home",
    },
    {
      id: 2,
      teks: "Mempelai",
      icon: "bx bxs-group",
      path: "#bride",
    },
    {
      id: 3,
      teks: "Tanggal",
      icon: "bx bxs-calendar-check",
      path: "#time",
    },
    {
      id: 4,
      teks: "Galeri",
      icon: "bx bxs-photo-album",
      path: "#galeri",
    },
    {
      id: 5,
      teks: "Ucapan",
      icon: "bx bxs-message-rounded-dots",
      path: "#wishas",
    },
  ],
};
