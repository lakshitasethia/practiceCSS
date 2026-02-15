const NavBar = () => {
  return (
  <nav className="fixed top-0 left-0 z-50 md:p-9 p-3 flex justify-between items-center w-full bg-transparent">
    <img src="/images/nav-logo.svg" alt="nav logo" className="hover:cursor-pointer hover:scale-120 hover:opacity-50 transition-all md:w-24 w-20" />
    <button className="rounded-full bg-[#fef3f0] px-7 py-3 font-bold text-[16px] hover:cursor-pointer hover:bg-light-brown transition-colors">FIND IN STORES</button>
  </nav>
);
};

export default NavBar;
