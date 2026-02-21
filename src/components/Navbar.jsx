import logo from '../assets/logo.svg'
import MyButton from './MyButton'

const Navbar = () => { 
    const navLinks = [
        { id: 1, name: 'PLATFORM', href: '#',hasArrow: true },
        { id: 2, name: 'DEVELOPERS', href: '#' ,hasArrow: true },
        { id: 3, name: 'BLOGS', href: '#',hasArrow: true  },
        { id: 4, name: 'COMPANY', href: '#' ,hasArrow: true },
    ]   
  return (
    <nav className='max-w-6xl mx-auto px-4 rounded-full navbar flex items-center justify-between p-4 mt-6 bg-red-600'>
        <div><img src={logo} alt="Sarvam AI Logo" className="h-5 w-auto" /></div>
        <div className='links'>
            {/* <a href="#" className='px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 after:content-[">"] after:ml-2'>PLATFORM</a>
            <a href="#" className='px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900'>DEVELOPERS</a>
            <a href="#" className='px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900'>BLOGS</a>
            <a href="#" className='px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900'>COMPANY</a> */}
            {navLinks.map((link) => (
                <a key={link.id} href={link.href} className={`px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 ${link.hasArrow ?'after:content-[">"] after:ml-1' : ''}`}>{link.name}</a>)
            )}
        </div>
        <div className='cta-buttons'>
            {/* <button className='bg-black text-white px-4 py-2 rounded-full mr-4 
               shadow-[inset_5px_2px_2px_#b8b9be,inset_-4px_-4px_4px_#ffffff] 
               transition-all duration-200'>Experience Sarvam</button> */}
               <MyButton className="mr-4" />
               <MyButton text='Talk to Sales' variant='white' />
            
            </div>

    </nav>
  )
}

export default Navbar