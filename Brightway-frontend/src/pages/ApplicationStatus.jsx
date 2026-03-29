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
import { BanknotesIcon } from "@heroicons/react/24/solid";
import { apiCall } from "../utils";
import img1 from "../assets/homebg.jpg";
import Seo from "../Seo";

export default function ApplicationStatus() {
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState({});

  const changeHandler = (e) => {
    setCode(e.target.value);
    if (e.target.value) {
      setError("");
    }
  };

  const submitCode = async (e) => {
    e.preventDefault();
    if (!code?.length) {
      setError("Please enter your application code.");
      return;
    }

    try {
      setIsLoading(true);
      setError("");
      const response = await apiCall.get(`/get_status/${code}`);
      if (response.status === 200 || response.status === 201) {
        setStatus(response?.data ?? {});
        setIsSuccess(true);
      } else {
        setError("Could not find an application with that code.");
      }
    } catch (err) {
      console.error("Failed to get application status", err);
      setError("Failed to get your application status. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Seo
        title="application status"
        description="application status tracking page."
        type="website"
      />
      <div className="bg-cover px-5 py-28" style={{ backgroundImage: `url(${img1})` }}>
        {!isSuccess && (
          <Card className="mx-auto my-10 w-full max-w-[24rem]">
            <CardHeader
              color="blue"
              floated={false}
              shadow={false}
              className="m-0 grid place-items-center rounded-b-none bg-cover px-4 py-8 text-center"
              style={{ backgroundImage: `url(${img1})` }}
            >
              <div className="rounded-full border border-white/10 bg-white/10 p-6 text-white">
                <BanknotesIcon className="h-10 w-10" />
              </div>
              <Typography variant="h4" color="white">
                Brightway Consultancy
              </Typography>
            </CardHeader>
            <CardBody>
              <form className="mt-6 flex flex-col gap-4" onSubmit={submitCode}>
                <div>
                  <Typography variant="small" color="blue-gray" className="mb-4 font-medium">
                    Enter your application code and click Submit
                  </Typography>
                  <Input
                    type="text"
                    label="Application code"
                    onChange={changeHandler}
                    size="lg"
                    value={code}
                    className="w-full"
                    error={Boolean(error)}
                  />
                  {error && <span className="text-red-500">{error}</span>}
                </div>
                <Button className="flex justify-center bg-secondary" size="lg" type="submit" disabled={isLoading}>
                  {!isLoading ? "Submit" : <Spinner />}
                </Button>
              </form>
            </CardBody>
          </Card>
        )}
        {isSuccess && (
          <div className="mx-auto mt-18 w-11/12 rounded-lg border-2 border-secondary bg-white p-5 text-base leading-relaxed text-gray-600 md:mt-32 md:w-1/2">
            <div className="text-center text-xl text-secondary">Your Application Progress</div>
            <div>Your application status is: {status.status}</div>
            <div className="text-base font-bold leading-relaxed text-gray-600">
              Status description
            </div>
            <div className="text-base leading-relaxed text-gray-600">{status.status_desc}</div>
          </div>
        )}
      </div>
    </>
  );
}
