import { useCallback, useEffect, useState } from "react"
import MobileMenu from "./MobileMenu"
import NavbarItem from "./NavbarItem"
import { BsChevronDown, BsSearch , BsBell} from "react-icons/bs"
import AccountMenu from "./AccountMenu"


const Top_Offset = 66

const Navbar = () => {

    const [ showMobileMenu, setShowMobileMenu ] = useState(false)
    const [ showAccountMenu, setAccountMenu ] = useState(false)
    const [ showBackground, setShowbackground ] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            if(window.scrollY >= Top_Offset) {
                setShowbackground(true)
            } else {
                setShowbackground(false)
            }
        }

        window.addEventListener('scroll', handleScroll)

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    },[])

    const toggleMobileMenu = useCallback(() => {
        setShowMobileMenu((current) => !current)
    },[])
    const toggleAccountMenu = useCallback(() => {
        setAccountMenu((current) => !current)
    },[])

    return (
        <nav className="fixed w-full z-40 ">
            <div className={`flex flex-row transition duration-500 ${showBackground ? 'bg-zinc-900 bg-opacity-90' : ''} items-center px-4 md:px-16 py-6`}>
                <img src="/images/logo.webp" className="h-4 lg:h-7" alt="logo" />
                <div className="flex-row ml-8 gap-7 hidden lg:flex">
                    <NavbarItem label="Home"  />
                    <NavbarItem label="Series"  />
                    <NavbarItem label="Films"  />
                    <NavbarItem label="New & popular"  />
                    <NavbarItem label="My list"  />
                    <NavbarItem label="Browse by languages"  />
                </div>
                <div onClick={toggleMobileMenu} className="lg:hidden flex flex-row ml-8 items-center gap-2 cursor-pointer relative">
                    <p className="text-white text-sm">Browse</p>
                    <BsChevronDown className={`text-white transition ${showMobileMenu ? 'rotate-180' : ''}`} />
                    <MobileMenu visible={showMobileMenu}/>
                </div>
                <div className="ml-auto flex flex-row items-center gap-7">
                    <div className="text-gray-200 hover:text-gray-300 cursor-pointer transition">
                        <BsSearch />
                    </div>
                    <div className="text-gray-200 hover:text-gray-300 cursor-pointer transition">
                        <BsBell />
                    </div>
                    <div onClick={toggleAccountMenu} className="flex flex-row items-center gap-2 cursor-pointer relative">
                        <div className="w-6 h-6 lg:w-10 lg:h-10 rounded-md overflow-hidden">
                            <img src="/images/profile.jpg" alt="" />
                        </div>
                        <BsChevronDown className={`text-white transition ${showAccountMenu ? 'rotate-180' : ''}`} />
                        <AccountMenu visible={showAccountMenu}/>
                    </div>
                </div>
            </div>

        </nav>
    )
}

export default Navbar