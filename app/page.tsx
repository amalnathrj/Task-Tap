import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import LandingCta from "./components/LandingCta"
import Reviews from "./components/Reviews"
import SearchPage from "./components/SearchPage"
import TaskCard from "./components/Taskcard"

export default function Home(){
  return (
    <div>

      < Navbar/>
      < SearchPage/>
      < TaskCard/>
      < Reviews/>
      < LandingCta/>
      < Footer/>
    </div>
  )
}
