import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Button from "./Button";
import { assets } from "../assets/assets";

const ContactSection = () => {
    return (
        <section className="py-12 sm:py-16 md:py-20 bg-white">

       <div className="container mx-auto max-w-6xl px-4 sm:px-6">

               <div className="bg-[#5856D61A] border border-[#B88D741A] rounded-3xl p-6 sm:p-8 md:p-14 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">


                    {/* LEFT CONTENT */}
                    <div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-poppins font-bold text-[#1E1E1E] mb-4">

                            Get In <span className="text-[#5856D6] font-poppins">Touch</span> !
                        </h2>

                      <p className="text-[#1E1E1E] font-poppins text-sm leading-relaxed max-w-full sm:max-w-sm mb-6">

                            Choose The Unique Xlivery Platform And Head Into The World Of
                            E-Commerce With Confidence And Ease. It's Simple.
                        </p>

                        <div className="space-y-2 sm:space-y-3">

                            <div className="flex items-center gap-3 text-[#5856D6] font-poppins font-medium">
                                <img src={assets.call_icon} className="w-4 h-4" />
                                <span>+980-375-5150</span>
                            </div>

                            <div className="flex items-center gap-3 text-[#5856D6] font-poppins font-medium">
                                <FaEnvelope />
                                <span>Contact@Info.Com</span>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT FORM */}
                <form className="space-y-3 sm:space-y-4">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                                type="text"
                                placeholder="First Name"
                                className="input-field border rounded-[25.5px] px-4 py-3 border-[#EEEEEE] bg-white placeholder-gray-400"
                            />
                            <input
                                type="text"
                                placeholder="Last Name"
                                className="input-field border rounded-[25.5px] px-4 py-3 border-[#EEEEEE] bg-white placeholder-gray-400"
                            />
                        </div>

                        <input
                            type="email"
                            placeholder="Email Address"
                            className="input-field border w-full rounded-[25.5px] px-4 py-3 border-[#EEEEEE] bg-white placeholder-gray-400"
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                                type="text"
                                placeholder="Contact No"
                                className="input-field border rounded-[25.5px] px-4 py-3 border-[#EEEEEE] bg-white placeholder-gray-400"
                            />
                            <input
                                type="text"
                                placeholder="Zip/Postal"
                                className="input-field border rounded-[25.5px] px-4 py-3 border-[#EEEEEE] bg-white placeholder-gray-400"
                            />
                        </div>

                        <textarea
                            placeholder="Message"
                            rows="4"
                            className="input-field w-full resize-none border rounded-[25.5px] px-4 py-3 border-[#EEEEEE] bg-white placeholder-gray-400"
                        />

                        <Button
                            type="submit"
                            text="Submit"
                           className="w-full sm:w-auto !bg-[#5B5FEF] !text-white !px-10 !py-3 !rounded-[25.5px] !font-semibold !font-poppins !transition"

                        />

                    </form>



                </div>
            </div>
        </section>
    );
};

export default ContactSection;
