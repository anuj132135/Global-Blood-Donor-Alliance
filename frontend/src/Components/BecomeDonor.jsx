import React from "react";
import { Button, Input, Label, Modal, Surface, TextField } from "@heroui/react";
import { Droplet, Heart, HeartHandshake } from "lucide-react";
import { useForm } from "react-hook-form";
import api from "../api/api";
import { useSelector } from "react-redux";

function BecomeDonor({ className }) {
  const user = useSelector((state) => state.user.value);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to become a donor?",
    );
    if (!confirmed) {
      return;
    }
    try {
      const response = await api.put(`/profile/become-donor/${user._id}`, {
        donor: "active",
        availableForDonation: true,
      });

      alert(response.data.message);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to become a donor");
    }
  };

  return (
    <Modal>
      <Button className={className} onClick={handleSubmit(onSubmit)}>
        <Droplet className="h-5 w-5" />
        Become a Donor
      </Button>
    </Modal>
  );
}

export default BecomeDonor;
