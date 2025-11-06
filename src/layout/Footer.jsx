import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
export default function Footer() {
    return (
        <>
            <div className="bg-blue-300 flex flex-col items-start h-[1400px] md:h-[350px] mt-16">
                <div className="bg-blue-300 w-full">
                    <div className="flex flex-col mx-auto my-auto w-[325px] h-20 md:flex-row md:items-center md: justify-between md:w-[1050px] ">
                        <h2 className="text-2xl font-bold text-blue-900">Twitter Api</h2>
                        
                    </div>
                </div>
                <div className="h-[1071px] w-[321px] mx-auto flex flex-col items-start gap-2 md:flex-row md:w-[1050px] md:flex-1/4 md:gap-32 ">
                    <div className="flex flex-col gap-2 mb-16">
                        <h5 className="text-blue-900 mb-2 font-bold text-[16px]">Company Info</h5>
                        <a href="" className="text-[#737373] text-[14px] font-bold">About Us</a>
                        <a href="" className="text-[#737373] text-[14px] font-bold">Carrier</a>
                        <a href="" className="text-[#737373] text-[14px] font-bold">We are hiring</a>
                        <a href="" className="text-[#737373] text-[14px] font-bold">Blog</a>
                    </div>
                    <div className="flex flex-col gap-2 mb-16">
                        <h5 className="text-blue-900 mb-2 font-bold text-[16px]">Legal</h5>
                        <a href="" className="text-[#737373] text-[14px] font-bold">About Us</a>
                        <a href="" className="text-[#737373] text-[14px] font-bold">Carrier</a>
                        <a href="" className="text-[#737373] text-[14px] font-bold">We are hiring</a>
                        <a href="" className="text-[#737373] text-[14px] font-bold">Blog</a>
                    </div>
                    <div className="flex flex-col gap-2 mb-16">
                        <h5 className="text-blue-900 mb-2 font-bold text-[16px]">Features</h5>
                        <a href="" className="text-[#737373] text-[14px] font-bold">Business Marketing</a>
                        <a href="" className="text-[#737373] text-[14px] font-bold">User Analytic</a>
                        <a href="" className="text-[#737373] text-[14px] font-bold">Live Chat</a>
                        <a href="" className="text-[#737373] text-[14px] font-bold">Unlimited Support</a>
                    </div>
                    <div className="flex flex-col gap-2 mb-16">
                        <h5 className="text-blue-900 mb-2 font-bold text-[16px]">Resources</h5>
                        <a href="" className="text-[#737373] text-[14px] font-bold">IOS & Android</a>
                        <a href="" className="text-[#737373] text-[14px] font-bold">Watch a Demo</a>
                        <a href="" className="text-[#737373] text-[14px] font-bold">Customers</a>
                        <a href="" className="text-[#737373] text-[14px] font-bold">API</a>
                    </div>
                    <div className="flex flex-col gap-2 mb-16">
                        <h5 className="text-blue-900 mb-2 font-bold text-[16px]">Get in Touch</h5>
                        <div className="flex">
                            <input placeholder="Your Email" type="text" id="subscribe" name="subscribe" className="bg-[#E6E6E6] text-[#737373] border-2 rounded-sm px-4 border-gray-300" />
                            <button htmlFor="subscribe" className="bg-[#23A6F0] text-white py-2 px-4 rounded-sm hover:bg-white hover:text-[#23A6F0] hover:border-2">Subscribe</button>
                        </div>
                        <p className="text-[#737373]">Lorem ipsum dolor sit amet.</p>
                        <div className="flex gap-4 mt-8">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-blue-600 transition"
                            >
                                <FaFacebook size={22} />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-pink-500 transition"
                            >
                                <FaInstagram size={22} />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-sky-500 transition"
                            >
                                <FaTwitter size={22} />
                            </a>
                        </div>
                    </div>
                    <div className="mx-auto bg-[#FAFAFA] my-auto w-full text-center md:hidden">
                        <h6 className="text-[16px] font-bold text-[#737373]">Made With Love By</h6>
                        <h6 className="text-[16px] font-bold text-[#737373]">Finland All Right Reserved</h6>
                    </div>

                </div>
            </div>
        </>
    );
}