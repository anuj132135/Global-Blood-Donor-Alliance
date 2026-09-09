import React from "react";
import { Button, Modal } from "@heroui/react";
import { Heart, HeartHandshake } from "lucide-react";
import { useForm } from "react-hook-form";
import api from "../api/api";
import getLocation from "../api/getLocaton";


function BloodRequest({ className }) {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const location = await getLocation();
      const requestData = {
        ...data,
        location,
      };

      const response = await api.post("/create-blood-request", requestData);

      alert(response.data.message);
      reset();
    } catch (error) {
      alert(error.message || "Something went wrong");
    }
  };

  return (
    <Modal>
      <Button className={className}>
        <HeartHandshake className="h-5 w-5" />
        Blood Request
      </Button>
      <Modal.Backdrop>
        <Modal.Container size="cover">
          <Modal.Dialog className="bg-[var(--bg-box-color)] lg:w-[35rem]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-red-900 text-[var(--primary-color)]">
                <Heart />
              </Modal.Icon>
              <Modal.Heading className="text-[var(--primary-color)] text-xl  customFont">
                Create Blood Request
              </Modal.Heading>
              <p className="text-sm/4 text-[var(--text-color)] -mt-2 my-2">
                Provide the required details to help find suitable blood donors
                or nearby blood banks.
              </p>
            </Modal.Header>
            <Modal.Body className="p-4">
              <form
                onSubmit={handleSubmit(onSubmit)}
                style={{ marginTop: "0px" }}
              >
                <div>
                  <label
                    htmlFor="patientName"
                    style={{ color: "lightGray", fontSize: "12px" }}
                  >
                    Patient Name
                  </label>
                  <input
                    type="text"
                    id="patientName"
                    placeholder="Full name of recipient"
                    {...register("patientName", { required: true })}
                  />
                  {errors.patientName && <span>This field is required</span>}
                </div>

                <div className="grid lg:grid-cols-2 gap-2 my-2">
                  <div>
                    <label
                      htmlFor="bloodGroup"
                      style={{ color: "lightGray", fontSize: "12px" }}
                    >
                      Blood Group
                    </label>
                    <select
                      id="bloodGroup"
                      {...register("bloodGroup", { required: true })}
                    >
                      <option value="A+">A+ Group</option>
                      <option value="A-">A- Group</option>
                      <option value="B+">B+ Group</option>
                      <option value="B-">B- Group</option>
                      <option value="AB+">AB+ Group</option>
                      <option value="AB-">AB- Group</option>
                      <option value="O+">O+ Group</option>
                      <option value="O-">O- Group</option>
                    </select>
                    {errors.bloodGroup && <span>This field is required</span>}
                  </div>

                  <div>
                    <label
                      htmlFor="unitsRequired"
                      style={{ color: "lightGray", fontSize: "12px" }}
                    >
                      Number of Units
                    </label>
                    <input
                      type="number"
                      id="unitsRequired"
                      {...register("unitsRequired", {required: "Units required"})}
                    />

                    {errors.unitsRequired && (
                      <p>{errors.unitsRequired.message}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="address"
                    style={{ color: "lightGray", fontSize: "12px" }}
                  >
                    Address
                  </label>
                  <input
                    type="text"
                    id="address"
                    {...register("address", { required: true })}
                  />
                  {errors.address && <span>This field is required</span>}
                </div>

                <div className="my-4">
                  <h1 className="my-2 text-white font-bold">Urgency Level</h1>
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 lg:gap-5">
                    <div className="relative my-2">
                      <input
                        type="radio"
                        id="normal"
                        value="Normal"
                        className="absolute peer invisible -z-10 "
                        {...register("urgency")}
                      />
                      <label
                        className="inline-block cursor-pointer peer-checked:bg-[var(--primary-color)]  w-full text-center rounded-2xl bg-transparent border border-gray-500"
                        style={{ padding: "4px", fontSize: "15px" }}
                        htmlFor="normal"
                      >
                        Normal (24h)
                      </label>
                    </div>
                    <div className="relative my-2">
                      <input
                        type="radio"
                        id="urgent"
                        value="Urgent"
                        className="absolute peer invisible -z-10 "
                        {...register("urgency")}
                      />
                      <label
                        className="inline-block cursor-pointer peer-checked:bg-[var(--primary-color)]  w-full text-center rounded-2xl bg-transparent border border-gray-500"
                        style={{ padding: "4px", fontSize: "15px" }}
                        htmlFor="urgent"
                      >
                        Urgent (12h)
                      </label>
                    </div>
                    <div className="relative my-2">
                      <input
                        type="radio"
                        id="emergency"
                        value="Emergency"
                        className="absolute peer invisible -z-10 "
                        {...register("urgency")}
                      />
                      <label
                        className="inline-block cursor-pointer peer-checked:bg-[var(--primary-color)]  w-full text-center rounded-2xl bg-transparent border border-gray-500"
                        style={{ padding: "4px", fontSize: "15px" }}
                        htmlFor="emergency"
                      >
                        Emergency (1-2h)
                      </label>
                    </div>
                  </div>
                </div>
                <div className="my-4">
                  <label
                    htmlFor="hospital_prescriptions"
                    style={{ color: "lightGray", fontSize: "12px" }}
                  >
                    Doctor Prescriptions / Remarks (Optional)
                  </label>
                  <textarea
                    id="hospital_prescriptions"
                    className="h-32 w-full rounded border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    {...register("hospital_prescriptions", {
                      required: "Hospital prescriptions are required",
                      maxLength: {
                        value: 200,
                        message: "Prescription cannot exceed 200 characters",
                      },
                    })}
                  ></textarea>

                  {errors.hospital_prescriptions && (
                    <span className="mt-1 text-sm text-red-500">
                      {errors.hospital_prescriptions.message}
                    </span>
                  )}
                </div>
                <input
                  type="submit"
                  value={isSubmitting ? "Submitting..." : "Send Blood Request"}
                  disabled={isSubmitting}
                  className={
                    isSubmitting ? "cursor-not-allowed" : "cursor-pointer"
                  }
                />
              </form>
            </Modal.Body>
            <Modal.Footer></Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}

export default BloodRequest;
