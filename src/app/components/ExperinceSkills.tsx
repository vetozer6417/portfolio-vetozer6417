'use client'
import Image from "next/image";
import Button from "./Button";
import Link from "next/link";

// ขาด responsive
function ExperinceSkills() {
    return (
        <section className="flex justify-center bg-greenBg lg:px-10 2xl:px-[80px] w-full">
            <div 
                className="
                grid grid-cols-1 md:grid-cols-2 md:grid-rows-5 
                py-5 
                lg:py-10
                px-5 
                gap-5 
                md:px-5 
                lg:gap-10 
                lg:px-0 
                lg:w-full 
                xl:w-[1280px] 
                2xl:w-[1280px]
            ">
                {/* Experience */}
                <div className="row-start-3 md:row-span-5 w-full bg-primary p-[2px]">
                    <div className='bg-gradient-to-r from-[#0d2962] to-[#9bc6e4] flex flex-row items-center justify-between'>
                        <h2 className="text-white ml-3">experiences</h2>
                        <Image src='/close-button.png' alt='Close' width={20} height={10} className="mr-1"/>
                    </div>
                    <div className="flex flex-col divide-y divide-zinc-500 divide-dashed gap-y-4">
                        <div className="p-2">
                            <h3 className="font-semibold font-lato text-lg italic mt-2">Clubism</h3>
                            <p className="text-zinc-600 text-sm mt-1"><span className="font-medium text-[#04008a]">Co-Founder & CTO</span> · April 2025 - Present</p>
                            <p className="text-zinc-600 text-sm mt-2 tracking-tight">Built and scaled a LINE-based reservation platform serving 8,000+ users and 10,000+ bookings. Processed over 1,000,000+ THB in transactions. Replaced manual chat-based reservations with a self-service booking and payment system, reducing response time and staff workload. Digitized nightclub operations, enabling real-time reporting and transaction transparency.</p>
                        </div>

                        <div className="p-2">
                            <h3 className="font-semibold font-lato text-lg italic">Primo World</h3>
                            <p className="text-zinc-600 text-sm mt-1"><span className="font-medium text-[#04008a]">Business Development Intern</span> · June 2025 – July 2025</p>
                            <p className="text-zinc-600 text-sm mt-2 tracking-tight">Conducted enterprise lead generation and cold outreach. Participated in client meetings, requirement gathering, and product demonstrations. Helped align Enterprise CRM solutions with client operational needs. Translated business problems into structured solution proposals.</p>
                        </div>

                        <div className="p-2">
                            <h3 className="font-semibold font-lato text-lg italic mt-2">Charoen Pokphand Group</h3>
                            <p className="text-zinc-600 text-sm mt-1"><span className="font-medium text-[#04008a]">Full-Stack Developer Intern</span> · May 2024 - July 2024</p>
                            <p className="text-zinc-600 text-sm mt-2 tracking-tight">Contributed to development of internal systems supporting risk management operations. Improved usability and workflow efficiency of internal tools. Worked across both system logic and user interface development. Implemented automated testing to improve system reliability.</p>
                        </div>
                    </div>
                    <div className="w-full flex justify-center pt-2 pb-5">
                        <Link href='/myprojects'><Button width={200} height={80}>Discover more</Button></Link>
                    </div>
                </div>
                {/* Certificates */}
                <div className="row-start-1 md:row-span-3 md:col-start-2 md:row-start-1 bg-primary p-[2px]">
                    <div className='bg-gradient-to-r from-[#0d2962] to-[#9bc6e4] flex flex-row items-center justify-between'>
                        <h2 className="text-white ml-3">certificates</h2>
                        <Image src='/close-button.png' alt='Close' width={20} height={10} className="mr-1"/>
                    </div>
                    <div className="flex flex-col pt-4 pr-2 gap-y-3 justify-center items-left">
                        <div className="flex flex-row ml-2 gap-5">
                            <div className="w-2/12 flex items-start justify-center pt-1">
                                <Image
                                    src='/aws-logo.jpg'
                                    alt="AWS logo placeholder"
                                    width={80}
                                    height={80}
                                />
                            </div>
                            <div className="w-10/12 flex justify-center flex-col">
                                <h3 className="font-semibold lg:text-sm">AWS Academy Graduate</h3>
                                <p className="lg:text-sm">Microservices and CI/CD Pipeline Builder</p>
                            </div>
                        </div>

                        <div className="flex flex-row ml-2 gap-5">
                            <div className="w-2/12 flex items-start justify-center pt-1">
                                <Image
                                    src="/isc2-logo.png"
                                    alt="ISC2 logo placeholder"
                                    width={80}
                                    height={80}
                                />
                            </div>
                            <div className="w-10/12 flex justify-center flex-col">
                                <h3 className="font-semibold lg:text-sm">ISC2</h3>
                                <p className="lg:text-sm">Certified in Cybersecurity</p>
                            </div>
                        </div>

                        <div className="flex flex-row ml-2 mb-2 gap-5">
                            <div className="w-2/12 flex items-start justify-center pt-1">
                                <Image
                                    src="/huawei-cloud.png"
                                    alt="Huawei Cloud logo placeholder"
                                    width={80}
                                    height={80}
                                />
                            </div>
                            <div className="w-10/12 flex justify-center flex-col">
                                <h3 className="font-semibold lg:text-sm">Huawei Cloud</h3>
                                <p className="lg:text-sm">HCCDA Tech Essentials</p>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Edu */}
                <div className="row-start-2 md:row-span-2 md:col-start-2 md:row-start-4 bg-primary p-[2px]">
                    <div className='bg-gradient-to-r from-[#0d2962] to-[#9bc6e4] flex flex-row items-center justify-between'>
                        <h2 className="text-white ml-3">education</h2>
                        <Image src='/close-button.png' alt='Close' width={20} height={10} className="mr-1"/>
                    </div>
                    <div className="flex flex-col divide-y divide-zinc-500 divide-dashed px-2 py-5 gap-y-5">
                        <div className="flex flex-col">
                            <h3 className="font-lato font-semibold italic">B.Eng. Computer Engineering and Digital Technology</h3>
                            <p className="text-sm text-zinc-600"><span className="font-medium text-[#04008a] mr-5">Chulalongkorn University</span>Aug 2023 - present</p>
                            <p className="text-sm font-medium text-[#04008a] mr-5"><span className="">GPA 3.50</span></p>
                        </div>
                        <div className="flex flex-col justify-center pt-3">
                            <h3 className="font-lato font-semibold italic">Samakkhi Witthayakhom School</h3>
                            <p className="text-sm text-zinc-600"><span className="font-medium text-[#04008a] mr-5">GPA 3.92</span>May 2020 - March 2022</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ExperinceSkills;