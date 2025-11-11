import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import Header from "./Header"
import Footer from "./Footer"


const Layout = ({token, Logout }) => {
  // const Layout = ({ tab, setTab, products, carts, token, Logout }) => {
  return (
    <div className="w-[1020px] mx-auto my-10  overflow-hidden border">
      <Header />
      <Navbar token={token} Logout={Logout} />
      <Outlet />
      <Footer />
    </div>
  )
}

export default Layout