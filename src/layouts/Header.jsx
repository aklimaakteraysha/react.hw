import React from 'react'
import Container from '../components/Container';
import Flex from '../components/Flex';
import Image from '../components/Image';
import Logo from '../assets/Logo.png'
import Button from '../components/Button';


const Header = () => {
  return (
   <div className="py-5 bg-[#243049] border-b- boder-b [#243049]">
    <Container>
      <Flex className="justify-between"> 
        <div className="">
          <Image imgSrc={Logo}/>
        </div>
        <div className="">
          <ul className="flex gap-x-10 items-center text-[#94A3B8]">
            <li className={"hover:text-red-400"}>Home</li>
            <li className={"hover:text-red-400"}>About</li>
             <li className={"hover:text-red-400"}>Skills</li>
            <li className={"hover:text-red-400"}>Projects</li>
            <li className={"hover:text-red-400"}>Experience</li>
            <li className={"hover:text-red-400"}>Contact</li>

          </ul>
        </div>
        <div className="">
          <Button btnName={'Download CV'}/>
        </div>
    
        


       


      </Flex>

    </Container>

  </div>
  );
};

export default Header
