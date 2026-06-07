import { useState } from "react";
import { ImLocation2 } from "@react-icons/all-files/im/ImLocation2";
import { HiOutlineMail } from "@react-icons/all-files/hi/HiOutlineMail";
import { FiPhoneIncoming } from "@react-icons/all-files/fi/FiPhoneIncoming";
import { Card, Input, Textarea, Button, Alert } from "@material-tailwind/react";
import { CheckCircleIcon, ExclamationTriangleIcon } from "@heroicons/react/24/solid";
import { Spinner } from "@material-tailwind/react";
import { apiCall } from "../utils";
import Seo from "../Seo";

const ContactPage = ({ isSection = false }) => {
  const [message, setMessage] = useState({
    fullName: "",
    phoneNo: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [open, setOpen] = useState(false);
  const [notification, setNotification] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const changeHandler = (e) => {
    const { name, value } = e.target;
    setMessage((prevValue) => {
      return { ...prevValue, [name]: value };
    });
    if (value) {
      setErrors(preErrors => {
        return { ...preErrors, [name]: '' }
      })
    }
  };
  const validateMessage = (data) => {
    const error = {}
    const emailPattern =
      /^(?=[a-zA-Z0-9@._%+-]{6,254}$)[a-zA-Z0-9._%+-]{1,64}@(?:[a-zA-Z0-9-]{1,63}\.){1,8}[a-zA-Z]{2,63}$/;
    var phoneno = /^[+]?[\d\s\-()]{7,20}$/;
    if (!data.fullName) {
      error.fullName = "full name is required"
    } else if (data.fullName?.length > 30) {
      error.fullName = "full name exceeds max limit"
    }
    if (!data.email) {
      error.email = 'email is required'
    } else if (!emailPattern.test(data.email)) {
      error.email = 'invalid email address'
    }
    if (!data.phoneNo) {
      error.phoneNo = "phone number is required"
    } else if (!data.phoneNo.match(phoneno)) {
      error.phoneNo = "please enter valid phone number"
    }
    if (!data.message) {
      error.message = "message is required"
    }
    setErrors(error)
    return error
  };
  const submitMessage = async (e) => {
    e.preventDefault();
    const isError = validateMessage(message);
    if (Object.values(isError)?.length > 0) {
      return;
    }
    else {
      try {
        setIsLoading(true)
        const response = await apiCall.post(`/bookings`, {
          fullName: message.fullName,
          email: message.email,
          phone: message.phoneNo,
          message: message.message,
        })
        if (response.status === 200 || response.status === 201) {
          setNotification({ isSuccess: true, title: "Success", message: "Your message was submitted successfully. Thank you for contacting us." })
          setMessage({ fullName: "", phoneNo: "", email: "", message: "" })
          setOpen(true)
        } else {
          setNotification({ isSuccess: false, title: "Failed", message: "Failed to send your message. Please try again." })
          setOpen(true)
        }
      }
      catch (error) {
        console.error("Failed to send message", error)
        setNotification({ isSuccess: false, title: "Failed", message: "Failed to send your message. Please try again." })
        setOpen(true)
      }
      finally {
        setIsLoading(false)
      }
    }
  }

  return (
    <div id="contact">
      {!isSection && (
        <Seo
          title="contact us"
          description="contact us page."
          type="website"
        />
      )}
      <div>
        <div className={`bg-primary px-5 md:px-10 ${isSection ? 'py-16' : 'py-32 sm:pt-40'} bg-contain text-white`}>
          <h1 className="text-center text-3xl font-bold text-secondary">
            GET IN TOUCH
          </h1>
          <div className="grid grid-cols-1 gap-5 md:gap-10 md:grid-cols-3 w-11/12 lg:w-4/5 mx-auto mt-10  md:mt-20 text-base leading-relaxed text-gray-600">
            <div className="text-center">
              <div className="flex flex-auto justify-center">
                <div className="max-w-fit rounded-full p-3 bg-secondary hover:bg-orange-700">
                  <ImLocation2 size={50} />
                </div>
              </div>
              <div className="text-xl text-white text-center mt-3">ADDRESS</div>
              <div className="flex justify-center gap-1">
                <div className="flex flex-col gap-2">
                  <div className="flex pt-1 gap-1">
                    <div>
                      <div className="text-lg text-center mt-3">Ethiopia</div>
                      <div className="text-sm text-left font-[400] mt-3" style={{ lineHeight: "2rem" }}>
                        123 Bole Road, Addis Ababa, Sunshine Plaza, 3rd Floor, Office 12
                      </div>
                    </div>

                  </div>
                  <div className="flex justify-start gap-1 mt-3">
                    <div>
                      <div className="text-lg text-center">USA</div>
                      <div className="text-sm text-left font-[500]">
                        456 Main Street, Suite 200, New York, NY 10001
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
            <div>
              <div className="flex flex-auto justify-center">
                <div className="rounded-full p-3 bg-secondary max-w-fit text-center hover:bg-orange-700">
                  <FiPhoneIncoming size={50} />
                </div>
              </div>
              <div className="text-xl text-white text-center mt-3">PHONE</div>
              <div className="text-lg text-center mt-3">Ethiopia</div>
              <div className="flex justify-center">
                <div>
                  <div className="flex items-center mt-2">
                    <FiPhoneIncoming />
                    <span className="ml-2  text-sm pt-1 font-[500]">
                      +251 900 000 001
                    </span>
                  </div>
                  <div className="flex items-center mt-3">
                    <FiPhoneIncoming />
                    <span className="ml-2 text-sm font-[500]">+251 900 000 002</span>
                  </div>
                  <div className="flex items-center mt-3">
                    <FiPhoneIncoming />
                    <span className="ml-2 text-sm font-[500]">+251 900 000 003</span>
                  </div>
                </div>
              </div>
              <div className="text-lg text-center mt-4">USA</div>
              <div className="flex justify-center">
                <div>
                  <div className="flex items-center mt-3">
                    <FiPhoneIncoming />
                    <span className="ml-2 text-sm font-[500]">+1 (212) 000-0001</span>
                  </div>
                  <div className="flex items-center mt-3">
                    <FiPhoneIncoming />
                    <span className="ml-2 text-sm font-[500]">+1 (212) 000-0002</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="flex flex-auto justify-center">
                <div className="rounded-full p-3 bg-secondary max-w-fit text-center hover:bg-orange-700">
                  <HiOutlineMail size={50} />
                </div>
              </div>
              <div className="text-xl text-white text-center mt-3">EMAIL</div>
              <div className="flex justify-center">
                <div>
                  <div className="flex items-center mt-3">
                    <HiOutlineMail />
                    <span className="ml-2  text-sm pt-1">
                      <a href="mailto:info@brightwayconsultancy.com" className="text-white hover:text-secondary font-[500]">info@brightwayconsultancy.com</a>

                    </span>
                  </div>
                  <div className="flex items-center mt-3">
                    <HiOutlineMail />
                    <span className="ml-2 text-sm">
                      <a href="mailto:hello@brightwayconsultancy.com" className="text-white hover:text-secondary font-[500]">hello@brightwayconsultancy.com</a>

                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="px-5 md:px-10 py-20 bg-contain">
          <div className="grid grid-cols-1 gap-5 md:gap-10 md:grid-cols-2 w-11/12 md:w-4/5 mx-auto">
            <div>
              <div className="text-2xl text-primary text-center">Message Us</div>
              <div className="text-base leading-relaxed text-gray-600 mt-7" >
                If you wish to be considered for application, please do
                not send a message, here – instead, please complete the application
                and our consultants will contact you
                after their review of your submitted application Documents.
              </div>
            </div>
            <div>
              <Card color="transparent" shadow={false}>
                <form className="mt-8 mb-2" onSubmit={submitMessage}>
                  <div className="mb-4 md:flex gap-6 w-full">
                    <div className="w-full">
                      <Input
                        size="lg"
                        type="text"
                        label="Full Name"
                        name="fullName"
                        onChange={changeHandler}
                        value={message.fullName}
                        error={errors.fullName ? true : false}
                        className="w-full"
                      />
                      {errors.fullName && <span className="text-red-500">{errors.fullName}</span>}
                    </div>
                    <div className="mt-5 md:mt-0 w-full">
                      <Input
                        size="lg"
                        type="tel"
                        label="Phone Number"
                        name="phoneNo"
                        onChange={changeHandler}
                        value={message.phoneNo}
                        error={errors.phoneNo ? true : false}
                        className="w-full"
                      />
                      {errors.phoneNo && <span className="text-red-500">{errors.phoneNo}</span>}
                    </div>
                  </div>
                  <div className="mb-4 min-w-full mt-5 md:mt-0">
                    <Input
                      size="lg"
                      type="email"
                      label="Email"
                      name="email"
                      onChange={changeHandler}
                      value={message.email}
                      className="w-full"
                      error={errors.email ? true : false}
                    />
                    {errors.email && <span className="text-red-500">{errors.email}</span>}
                  </div>
                  <div className="w-full mt-5 md:mt-0">
                    <Textarea
                      type="text"
                      label="Message"
                      name="message"
                      onChange={changeHandler}
                      value={message.message}
                      error={errors.message ? true : false}
                    />
                    {errors.message && <span className="text-red-500">{errors.message}</span>}
                  </div>

                  <Button type="submit" className="mt-6 bg-secondary" disabled={isLoading}>
                    {!isLoading ? "Submit" : <span>Submitting <Spinner /></span>}
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
        <Alert
          open={open}
          color={notification.isSuccess ? 'green' : 'red'}
          className="max-w-screen-md fixed top-24 right-0"
          icon={notification.isSuccess ? <CheckCircleIcon className="mt-px h-6 w-6" /> : <ExclamationTriangleIcon className="mt-px h-6 w-6" />}
          onClose={() => setOpen(false)}
        >
          <h5>
            {notification.isSuccess ? "Success" : "Failed"}
          </h5>
          <div className="text-white mt-2 font-normal">
            {notification.message}
          </div>
        </Alert>
      </div>
    </div>
  );
};

export default ContactPage;
