
import { useState } from "react";
import {
  Card,
  CardHeader,
  CardBody,
  Input,
  Button,
  Typography,
  Spinner,
} from "@material-tailwind/react";
import { PhoneIcon } from "@heroicons/react/24/solid";
import { apiCall } from "../utils";
import img1 from "../assets/bgall.jpg";
import Seo from "../Seo";

const BookConsulting = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrorMsg("");
    setSuccessMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.phone) {
      setErrorMsg("Please fill in your name, email and phone.");
      return;
    }

    try {
      setIsLoading(true);
      setErrorMsg("");
      setSuccessMsg("");

      const res = await apiCall.post("/bookings", form);

      if (res.status === 201 || res.status === 200) {
        setSuccessMsg(
          "Thank you! We received your request and will contact you soon."
        );
        setForm({ fullName: "", email: "", phone: "", message: "" });
      } else {
        setErrorMsg("Something went wrong. Please try again later.");
      }
    } catch (err) {
      console.error("Could not send booking request", err);
      setErrorMsg("Could not send your request. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Seo
        title="Book a Consultation"
        description="Book a consultation with Kuraz Consultancy."
        type="website"
      />
      <div
        className="min-h-screen flex items-center justify-center px-4 py-20 bg-cover"
        style={{ backgroundImage: `url(${img1})` }}
      >
        <Card className="w-full max-w-[28rem] mx-auto">
          <CardHeader
            color="blue"
            floated={false}
            shadow={false}
            className="m-0 grid place-items-center rounded-b-none py-8 px-4 text-center bg-cover"
            style={{ backgroundImage: `url(${img1})` }}
          >
            <div className="rounded-full border border-white/10 bg-white/10 p-5 text-white">
              <PhoneIcon className="h-8 w-8" />
            </div>
            <Typography variant="h4" color="white" className="mt-4">
              Book a Consultation
            </Typography>
            <Typography
              variant="small"
              color="white"
              className="opacity-80 mt-1"
            >
              Enter your details and we&apos;ll reach out to you.
            </Typography>
          </CardHeader>

          <CardBody>
            <form className="mt-4 flex flex-col gap-4" onSubmit={handleSubmit}>
              <div>
                <Typography
                  variant="small"
                  color="blue-gray"
                  className="mb-1 font-medium"
                >
                  Full name
                </Typography>
                <Input
                  name="fullName"
                  label="Full name"
                  size="lg"
                  value={form.fullName}
                  onChange={handleChange}
                />
              </div>

              <div>
                <Typography
                  variant="small"
                  color="blue-gray"
                  className="mb-1 font-medium"
                >
                  Email
                </Typography>
                <Input
                  name="email"
                  type="email"
                  label="Email"
                  size="lg"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <Typography
                  variant="small"
                  color="blue-gray"
                  className="mb-1 font-medium"
                >
                  Phone number
                </Typography>
                <Input
                  name="phone"
                  type="tel"
                  label="Phone number"
                  size="lg"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>

              <div>
                <Typography
                  variant="small"
                  color="blue-gray"
                  className="mb-1 font-medium"
                >
                  Message (optional)
                </Typography>
                <Input
                  name="message"
                  label="How can we help you?"
                  size="lg"
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              {errorMsg && (
                <Typography variant="small" color="red" className="mt-1">
                  {errorMsg}
                </Typography>
              )}
              {successMsg && (
                <Typography variant="small" color="green" className="mt-1">
                  {successMsg}
                </Typography>
              )}

              <Button
                type="submit"
                className="mt-2 bg-secondary flex items-center justify-center"
                size="lg"
                disabled={isLoading}
              >
                {isLoading ? <Spinner className="h-5 w-5" /> : "Submit"}
              </Button>
            </form>
          </CardBody>
        </Card>
      </div>
    </>
  );
};

export default BookConsulting;
