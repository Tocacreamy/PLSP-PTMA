// TYPE


export type NavLink = {
  link: string;
  text: string;
};

export type Card = {
  title: string;
  imageUrl: string;
  date: string;
};

export type Container = {
  title:string;
  children : React.ReactNode;
}
// DATA

export const navigationsLink: NavLink[] = [
  { text: "BERANDA", link: "/" },
  { text: "TENTANG", link: "/tentang" },
  { text: "PERATURAN", link: "/" },
  { text: "PENDIRIAN LSP", link: "/" },
  { text: "MATERI PELATIHAN", link: "/" },
  { text: "DASHBOARD", link: "/dashboard" },
];
