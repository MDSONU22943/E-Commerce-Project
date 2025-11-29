import React from 'react'
import { Link, NavLink } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='flex items-center gap-15 bg-gray-700 py-3 px-8'>
    <img src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpng.pngtree.com%2Fpng-clipart%2F20221001%2Foriginal%2Fpngtree-shopping-logo-design-for-online-store-website-png-image_8647300.png&f=1&nofb=1&ipt=6772ee0ea3833179df663a2937e675b047ea37064a8f7ccc754656ae33f925b0" alt="" className='w-20' />
      <div className='text-2xl flex gap-7 '>
        <Menu to={'/'} title={'Home'}/>
        <Menu to={'/products'} title={'Products'}/>
      </div>
    </div>
  )
}


const Menu = ({to, title}) => {
    return (
        <NavLink to={to} className={({isActive})=> isActive? 'text-[tomato]':""}>{title}</NavLink>
    )
}

export default Navbar
