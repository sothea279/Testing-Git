import Section from "./Section.tsx";
import HeroSection from "./HeroSection.tsx";
import Footer from "./Footer.tsx";

function Home (){
    return(
        <>
            <div
                className="items-center w-10/12 grid-cols-2 mx-auto overflow-x-hidden lg:grid md:py-14 lg:py-24 xl:py-14 lg:mt-3 xl:mt-5"
                data-aos="fade-right" data-aos-duration="800">
                <div className="pr-2 md:mb-14 py-14 md:py-0">
                    <h1 className="text-3xl font-semibold text-blue-900 xl:text-5xl lg:text-3xl"><span
                        className="block w-full">Get a financial experience</span> for growing your business!</h1>
                    <p className="py-4 text-lg text-gray-500 2xl:py-8 md:py-6 2xl:pr-5">
                        Empowering you to make better financial decisions, We truly are professional money planners...
                    </p>
                    <div className="mt-4">
                        <a href="#contact"
                           className="px-5 py-3 text-lg tracking-wider text-white bg-blue-500 rounded-lg md:px-8 hover:bg-blue-600 group"><span>Explore More</span>
                        </a>
                    </div>
                </div>

                <div className="pb-10 overflow-hidden md:p-10 lg:p-0 sm:pb-0">
                    <img id="heroImg1"
                         className="transition-all duration-300 ease-in-out hover:scale-105 lg:w-full sm:mx-auto sm:w-4/6 sm:pb-12 lg:pb-0"
                         src="https://bootstrapmade.com/demo/templates/FlexStart/assets/img/hero-img.png"
                         alt="Awesome hero page image" width="500" height="488"/>
                </div>
            </div>


            <div className="relative flex flex-col items-center mx-auto lg:flex-row-reverse lg:max-w-5xl lg:mt-12 xl:max-w-6xl">

                <div className="w-full h-64 lg:w-1/2 lg:h-auto">
                    <img className="h-full w-full object-cover" src="https://picsum.photos/id/1018/2000" alt="Winding mountain road"/> 
                </div>

                <div
                    className="max-w-lg bg-white md:max-w-2xl md:z-10 md:shadow-lg md:absolute md:top-0 md:mt-48 lg:w-3/5 lg:left-0 lg:mt-20 lg:ml-20 xl:mt-24 xl:ml-12">
                    <div className="flex flex-col p-12 md:px-16">
                        <h2 className="text-2xl font-medium uppercase text-green-800 lg:text-4xl">Winding Mountain Road</h2>
                        <p className="mt-4">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                            dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                            ex ea commodo consequat.
                        </p>
                        <div className="mt-8">
                            <a href="#"
                               className="inline-block w-full text-center text-lg font-medium text-gray-100 bg-green-600 border-solid border-2 border-gray-600 py-4 px-10 hover:bg-green-800 hover:shadow-md md:w-48">Read
                                More</a>
                        </div>
                    </div>
                </div>
            </div>
            
            <HeroSection/>
            <Section/>
            <Footer/>
        </>
    )

}

export default Home;